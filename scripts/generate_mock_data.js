/**
 * generate_mock_data.js
 * Generates daily mock data from monthly totals and writes to mock_data.js
 * Run: node scripts/generate_mock_data.js
 */
const fs = require('fs');
const path = require('path');

// ============================================================
// Monthly totals (user provided + Apr 2026 estimated)
// ============================================================
const MONTHLY = {
    '2025-10': {
        days: 31,
        payAmt: 417479.95,
        activeSkuCnt: 35,
        refundAmt: 40888.96,
        payItemCnt: 11224,
        payBuyerCnt: 6274,
        payConvertRate: 10.95,  // %
        avgOrderPrice: 66.50,
        newBuyerCnt: 5693,
        oldBuyerCnt: 581,
        oldBuyerPayAmt: 42716.89,
    },
    '2025-11': {
        days: 30,
        payAmt: 459711.55,
        activeSkuCnt: 37,
        refundAmt: 47291.61,
        payItemCnt: 12545,
        payBuyerCnt: 5839,
        payConvertRate: 9.51,
        avgOrderPrice: 78.73,
        newBuyerCnt: 5258,
        oldBuyerCnt: 581,
        oldBuyerPayAmt: 41583.69,
    },
    '2025-12': {
        days: 31,
        payAmt: 613950.62,
        activeSkuCnt: 39,
        refundAmt: 69278.67,
        payItemCnt: 18087,
        payBuyerCnt: 8459,
        payConvertRate: 9.94,
        avgOrderPrice: 72.58,
        newBuyerCnt: 7598,
        oldBuyerCnt: 861,
        oldBuyerPayAmt: 64246.10,
    },
    '2026-01': {
        days: 31,
        payAmt: 747200.43,
        activeSkuCnt: 34,
        refundAmt: 75321.42,
        payItemCnt: 13209,
        payBuyerCnt: 6965,
        payConvertRate: 7.52,
        avgOrderPrice: 107.28,
        newBuyerCnt: 6278,
        oldBuyerCnt: 687,
        oldBuyerPayAmt: 75357.62,
    },
    '2026-02': {
        days: 28,
        payAmt: 818125.13,
        activeSkuCnt: 39,
        refundAmt: 84570.36,
        payItemCnt: 12809,
        payBuyerCnt: 9026,
        payConvertRate: 8.49,
        avgOrderPrice: 90.64,
        newBuyerCnt: 8111,
        oldBuyerCnt: 915,
        oldBuyerPayAmt: 80891.54,
    },
    '2026-03': {
        days: 31,
        payAmt: 993657.93,
        activeSkuCnt: 32,
        refundAmt: 96772.57,
        payItemCnt: 12598,
        payBuyerCnt: 10179,
        payConvertRate: 10.05,
        avgOrderPrice: 97.62,
        newBuyerCnt: 9076,
        oldBuyerCnt: 1103,
        oldBuyerPayAmt: 93606.09,
    },
    // ---- April 2026: estimated based on March trend ----
    '2026-04': {
        days: 30,
        payAmt: 1048000.00,       // ~+5.5% from March
        activeSkuCnt: 33,
        refundAmt: 102500.00,
        payItemCnt: 13200,
        payBuyerCnt: 10700,
        payConvertRate: 10.20,
        avgOrderPrice: 97.94,
        newBuyerCnt: 9550,
        oldBuyerCnt: 1150,
        oldBuyerPayAmt: 98800.00,
    },
};

// ============================================================
// Seeded pseudo-random number generator (deterministic)
// ============================================================
function makeRng(seed) {
    let s = seed;
    return function () {
        s = (s * 1664525 + 1013904223) & 0xffffffff;
        return ((s >>> 0) / 0xffffffff);
    };
}

// ============================================================
// Distribute a total across N days; each day ±10% of average
// Returns float array that sums to total
// ============================================================
function distributeFloat(total, days, rng) {
    const avg = total / days;
    const weights = [];
    for (let i = 0; i < days; i++) {
        // between 0.90 and 1.10 of average
        weights.push(0.90 + rng() * 0.20);
    }
    const wSum = weights.reduce((a, b) => a + b, 0);
    return weights.map(w => (w / wSum) * total);
}

// Integer version — sums exactly to total
function distributeInt(total, days, rng) {
    const floats = distributeFloat(total, days, rng);
    const ints = floats.map(v => Math.floor(v));
    let remainder = total - ints.reduce((a, b) => a + b, 0);
    // distribute remainder 1-by-1 to days with biggest fractional parts
    const fracs = floats.map((v, i) => ({ i, f: v - ints[i] }));
    fracs.sort((a, b) => b.f - a.f);
    for (let k = 0; k < remainder; k++) ints[fracs[k].i]++;
    return ints;
}

// ============================================================
// Generate all days
// ============================================================
const result = {};

for (const [ym, m] of Object.entries(MONTHLY)) {
    const [year, mon] = ym.split('-').map(Number);
    const seed = year * 1000 + mon;
    const rng = makeRng(seed);

    // Float fields
    const payAmts       = distributeFloat(m.payAmt,       m.days, makeRng(seed + 1));
    const refundAmts    = distributeFloat(m.refundAmt,    m.days, makeRng(seed + 2));
    const oldBuyerPays  = distributeFloat(m.oldBuyerPayAmt, m.days, makeRng(seed + 3));

    // Integer fields
    const payItemCnts   = distributeInt(m.payItemCnt,   m.days, makeRng(seed + 4));
    const payBuyerCnts  = distributeInt(m.payBuyerCnt,  m.days, makeRng(seed + 5));
    const newBuyerCnts  = distributeInt(m.newBuyerCnt,  m.days, makeRng(seed + 6));
    const oldBuyerCnts  = distributeInt(m.oldBuyerCnt,  m.days, makeRng(seed + 7));

    for (let d = 0; d < m.days; d++) {
        const day = String(d + 1).padStart(2, '0');
        const dateKey = `${ym}-${day}`;

        const payBuyer  = payBuyerCnts[d] || 1;
        const newBuyer  = Math.min(newBuyerCnts[d], payBuyer);
        const oldBuyer  = payBuyer - newBuyer;
        const payItem   = payItemCnts[d];
        const payAmt    = parseFloat(payAmts[d].toFixed(2));
        const refund    = parseFloat(refundAmts[d].toFixed(2));
        const oldPay    = parseFloat(oldBuyerPays[d].toFixed(2));
        const avgOrder  = parseFloat((payAmt / payBuyer).toFixed(2));

        // 转化率: daily ±10% around monthly average
        const rng2 = makeRng(seed + d * 17);
        const convertRate = parseFloat(
            (m.payConvertRate * (0.90 + rng2() * 0.20)).toFixed(2)
        );

        // 动销商品数: slight daily variation around monthly value
        const rng3 = makeRng(seed + d * 31);
        const activeSkuCnt = Math.round(m.activeSkuCnt * (0.90 + rng3() * 0.20));

        result[dateKey] = {
            payAmt,
            activeSkuCnt,
            refundAmt: refund,
            payItemCnt: payItem,
            payBuyerCnt: payBuyer,
            payConvertRate: convertRate,
            avgOrderPrice: avgOrder,
            newBuyerCnt: newBuyer,
            oldBuyerCnt: oldBuyer,
            oldBuyerPayAmt: oldPay,
        };
    }
}

// ============================================================
// Helper function source (will be embedded in mock_data.js)
// ============================================================
const helperFunctions = `
    /**
     * Get data for a single day
     * @param {string} date - "YYYY-MM-DD"
     * @returns {object|null}
     */
    window.MOCK.getDay = function(date) {
        return window.MOCK.DATA[date] || null;
    };

    /**
     * Get aggregated data for a date range (inclusive both ends)
     * @param {string} startDate - "YYYY-MM-DD"
     * @param {string} endDate   - "YYYY-MM-DD"
     * @returns {object} aggregated metrics
     */
    window.MOCK.getRange = function(startDate, endDate) {
        const result = {
            payAmt: 0,
            activeSkuCnt: 0,
            refundAmt: 0,
            payItemCnt: 0,
            payBuyerCnt: 0,
            payConvertRate: 0,
            avgOrderPrice: 0,
            newBuyerCnt: 0,
            oldBuyerCnt: 0,
            oldBuyerPayAmt: 0,
        };
        let count = 0;
        let d = new Date(startDate);
        const end = new Date(endDate);
        while (d <= end) {
            const key = d.toISOString().slice(0, 10);
            const day = window.MOCK.DATA[key];
            if (day) {
                result.payAmt         += day.payAmt;
                result.activeSkuCnt    = Math.max(result.activeSkuCnt, day.activeSkuCnt);
                result.refundAmt      += day.refundAmt;
                result.payItemCnt     += day.payItemCnt;
                result.payBuyerCnt    += day.payBuyerCnt;
                result.payConvertRate += day.payConvertRate;
                result.newBuyerCnt    += day.newBuyerCnt;
                result.oldBuyerCnt    += day.oldBuyerCnt;
                result.oldBuyerPayAmt += day.oldBuyerPayAmt;
                count++;
            }
            d.setDate(d.getDate() + 1);
        }
        if (count > 0) {
            result.payAmt         = parseFloat(result.payAmt.toFixed(2));
            result.refundAmt      = parseFloat(result.refundAmt.toFixed(2));
            result.oldBuyerPayAmt = parseFloat(result.oldBuyerPayAmt.toFixed(2));
            result.payConvertRate = parseFloat((result.payConvertRate / count).toFixed(2));
            result.avgOrderPrice  = result.payBuyerCnt > 0
                ? parseFloat((result.payAmt / result.payBuyerCnt).toFixed(2))
                : 0;
        }
        return result;
    };

    /**
     * Format a number with commas and optional decimals
     * @param {number} n
     * @param {number} decimals
     * @returns {string}
     */
    window.MOCK.fmt = function(n, decimals) {
        decimals = decimals !== undefined ? decimals : 0;
        return n.toLocaleString('zh-CN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    };
`;

// ============================================================
// Render output file
// ============================================================
const dataJson = JSON.stringify(result, null, 4);

const output = `/* =========================================================
 * mock_data.js — Daily metrics from 2025-10-01 to 2026-04-30
 * Generated by scripts/generate_mock_data.js
 * DO NOT EDIT MANUALLY
 * =========================================================*/
window.MOCK = window.MOCK || {};
window.MOCK.DATA = ${dataJson};
${helperFunctions}
// Backwards compatibility alias for code that uses window.MOCK_DATA
window.MOCK_DATA = window.MOCK.DATA;
`;

const outPath = path.join(__dirname, '..', 'mock_data.js');
fs.writeFileSync(outPath, output, 'utf8');

// ============================================================
// Print monthly validation
// ============================================================
console.log('\n=== Monthly Validation ===');
for (const [ym, m] of Object.entries(MONTHLY)) {
    const [year, mon] = ym.split('-').map(Number);
    let totalPay = 0, totalItems = 0, totalBuyers = 0;
    for (let d = 1; d <= m.days; d++) {
        const day = String(d).padStart(2, '0');
        const entry = result[`${ym}-${day}`];
        if (entry) {
            totalPay += entry.payAmt;
            totalItems += entry.payItemCnt;
            totalBuyers += entry.payBuyerCnt;
        }
    }
    const payDiff = ((totalPay - m.payAmt) / m.payAmt * 100).toFixed(3);
    console.log(`${ym}: payAmt=${totalPay.toFixed(2)} (${payDiff}% vs target ${m.payAmt}), items=${totalItems}/${m.payItemCnt}, buyers=${totalBuyers}/${m.payBuyerCnt}`);
}

const totalDays = Object.keys(result).length;
console.log(`\nTotal days generated: ${totalDays}`);
console.log(`Output: ${outPath}`);
