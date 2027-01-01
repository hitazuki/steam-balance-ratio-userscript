"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");

const script = require(path.resolve(
  __dirname,
  "../steam-balance-ratio.user.js"
));

// Item name and game overlap horizontally. Keep clear of both and the date.
assert.deepEqual(script.listingGap([
  { left: 687, right: 838 }, { left: 82, right: 158 },
  { left: 27, right: 72 }, { left: 82, right: 183 }, { left: 889, right: 990 }
]), { center: 435, width: 488 });
assert.equal(script.listingGap([{ left: 12, right: 549 }, { left: 576, right: 690 }]), null);
assert.equal(script.listingGap([]), null);

// SIH's name cell ends before the date column, with no text at its right edge.
const nameCell = [{ left: 10, right: 54 }, { left: 68, right: 143 }, { left: 68, right: 168 }];
assert.deepEqual(script.listingGap(nameCell, 582), { center: 375, width: 398 });
assert.deepEqual(script.listingGap(nameCell, 350), { center: 259, width: 166 });
assert.equal(script.listingGap(nameCell, 247), null);
assert.equal(script.listingGap([], 582), null);
assert.equal(script.listingGap(nameCell), null);

assert.equal(script.currencyCodeFromId(12), "PHP");
assert.equal(script.currencyCodeFromId(5), "RUB");
assert.equal(script.currencyCodeFromId(999), null);

assert.deepEqual(
  script.marketItemFromUrl(
    "https://steamcommunity.com/market/listings/730/Fracture%20Case"
  ),
  { appid: "730", marketHashName: "Fracture Case" }
);
assert.equal(script.marketItemFromUrl("https://steamcommunity.com/market/"), null);

assert.deepEqual(
  script.newListingAmounts({ eCurrency: 1, unPrice: 1893, unFee: 283 }, false),
  { currencyId: 1, net: 18.93, gross: 21.76 }
);
assert.deepEqual(
  script.newListingAmounts({ eCurrency: 1, unPrice: 8, unFee: 2 }, false),
  { currencyId: 1, net: 0.08, gross: 0.10 }
);
assert.deepEqual(
  script.newListingAmounts({ currencyid: 1023, price: "1000", steam_fee: "50", publisher_fee: "100" }, true),
  { currencyId: 23, net: 10, gross: 11.5 }
);
assert.equal(script.newListingAmounts({ eCurrency: 23, unPrice: 100 }, false), null);

assert.equal(script.isNoListingMessage("此物品不在货架上。"), true);
assert.equal(script.isNoListingMessage("提示：此物品不在货架上。"), true);
assert.equal(script.isNoListingMessage("  目前无人挂出此物品。 "), true);
assert.equal(
  script.isNoListingMessage("There are no listings currently available for this item."),
  true
);
assert.equal(script.isNoListingMessage("3841656 人请求购买"), false);

assert.equal(script.parsePrice("P3757.93", "PHP"), 3757.93);
assert.equal(script.parsePrice("₱3,757.93", "PHP"), 3757.93);
assert.equal(script.parsePrice("3.757,93 €", "EUR"), 3757.93);
assert.equal(script.parsePrice("¥ 3,758", "JPY"), 3758);
assert.equal(script.parsePrice("-193.28 (-6%)", "PHP"), null);
assert.equal(script.parsePrice("not a price", "PHP"), null);

const quote = script.calculateQuote(341.97, 297.37, 267);
assert.equal(quote.convertedGross.toFixed(2), "341.97");
assert.equal(quote.convertedNet.toFixed(2), "297.37");
assert.equal(quote.ratio.toFixed(2), "89.79");

assert.equal(script.calculateQuote(null, 8.7, 5), null);
assert.equal(script.calculateQuote(10, 8.7, null).ratio, null);

const steamRate = script.calculateSteamRate(3757.93, 413);
assert.equal(steamRate.toFixed(8), "0.10990093");
const steamQuote = script.calculateQuote(
  3757.93 * steamRate,
  3267.78 * steamRate,
  267
);
assert.equal(steamQuote.convertedGross.toFixed(2), "413.00");
assert.equal(steamQuote.convertedNet.toFixed(2), "359.13");
assert.equal(steamQuote.ratio.toFixed(2), "74.35");

assert.equal(script.ratioClass(70), "good");
assert.equal(script.ratioClass(75), "warn");
assert.equal(script.ratioClass(81), "bad");
assert.equal(script.ratioClass(null), "missing");

console.log("steam-balance-ratio userscript tests passed");
