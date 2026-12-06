# Steam 市场货币换算与挂刀比例

`steam-balance-ratio.user.js` 是一个无后端依赖的油猴脚本，在浏览器版 Steam
饰品详情页、市场首页和“我的上架”页面运行。它通过 Steam 市场 `priceoverview` 接口分别读取 Steam 货币与目标货币
下的最低售价，由 Steam 返回值计算换算率，再换算当前最低挂单和自己挂单的买家含费价与卖家
税后到账价。用户只需用目标货币填写买入价，不需要手填汇率。

## 安装

1. 在 Chrome、Edge 或 Firefox 安装 Tampermonkey。
2. 打开 [Greasy Fork 脚本页面](https://greasyfork.org/zh-CN/scripts/592475-steam-%E5%B8%82%E5%9C%BA%E8%B4%A7%E5%B8%81%E6%8D%A2%E7%AE%97%E4%B8%8E%E6%8C%82%E5%88%80%E6%AF%94%E4%BE%8B)
   并点击“安装此脚本”；也可以从 [GitHub Raw 地址](https://raw.githubusercontent.com/hitazuki/steam-balance-ratio-userscript/main/steam-balance-ratio.user.js)
   直接安装。
3. 登录浏览器版 Steam，打开形如
   `https://steamcommunity.com/market/listings/730/...` 的饰品页面，或打开市场首页查看
   “我正在出售的物品”。新版市场从首页进入[我的上架](https://steamcommunity.com/market/activelistings)。

脚本通过 Steam 钱包、挂单或订单簿的货币编号识别页面货币。菲律宾比索的
Steam 货币编号是 `12`，脚本会显示为 ISO 代码 `PHP`，不会根据页面中可能显示成 `P`
的符号进行猜测。

## 使用

- 选择目标货币，例如 `CNY`。
- 用目标货币填写该饰品的买入总成本。

详情页的最低价汇总和「我的挂单」会显示含费折合价、税后到账折合价和挂刀比例：

```text
挂刀比例 = 买入价 / Steam 税后到账折合价 × 100%
```

目标货币全局保存在 Tampermonkey 本地存储中；买入价按
`appid + market_hash_name + 目标货币` 分别保存。脚本不请求第三方平台，不读取或保存
Steam Cookie、会话令牌和钱包余额。

“我的上架”列表会按物品读取此前保存的买入价并显示挂刀比例。也可以直接在
每条折合卡片的“买入”输入框填写目标货币成本；相同物品共用该价格，任意一行保存后
其他同名条目会同步更新。新版详情页把不同磨损或版本归在同一页时，每个挂单仍使用
该挂单对应物品的买入成本。安装 Steam Inventory Helper 后，详情页顶部的
“Selling - My Listings”面板也会按行显示这些数据。

详情页的最低价优先取当前筛选下已加载的实际卖单，包括 Steam Inventory Helper 的挂单卡片。
含费价和到账价取自最低挂单。挂刀比例优先使用该版本已保存的买入价，缺少时使用工具栏的买入价，
并在结果旁标明。没有可用挂单时，脚本会显示
Steam 订单簿或 `priceoverview` 的参考价。暂时取不到实时报价时，还可使用最近一次 Steam
换算率和本地保存的最低售价。

当前版本处理饰品详情页挂单列表和已上架列表，不修改求购区、历史图表或
Steam 客户端内置页面。

## 本地验证

项目不需要安装 npm 依赖，使用 Node.js 直接检查：

```bash
node --check steam-balance-ratio.user.js
node tests/steam-balance-ratio.test.cjs
```

## 发布

每次修改脚本后递增头部的 `@version`，通过测试并推送 `main`。Greasy Fork 可以直接
同步上述 Raw 地址。通过 Greasy Fork 安装的版本由 Greasy Fork 自身管理更新地址。

## 许可证

[MIT](LICENSE)
