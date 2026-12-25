---
specdojo:
  id: prj-0001:pjr-1g02-decision-material-tools-and-delivery
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:28:07Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T16:31:43Z"
  conclusion: 道具・画面の型・文書サイトの配信の未決 3 件の選択肢とお勧めをそろえた。決めるのは indie
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: decision
---

# PJR-1G02 道具・画面の型・文書サイトの配信の未決 3 件の、判断の材料をそろえる

## 1. 概要

外部の資料を調べ、選択肢とお勧めをまとめる。決定はしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した

## 3. 完了条件

- 対象: PJR-3R8F（オーケストレーターを検証する道具の選定）、PJR-MXQB（画面のルールの型）、PJR-PST5（文書サイトの閲覧の認証と配信）。
- 外部の道具やサービスを挙げるときは、公式の資料で今の機能・料金・ライセンスを確かめ、URL と確かめた日を書く。
- 項目ごとに、いまの状態・決めないと困ること・選択肢（利点と欠点）・お勧めとその理由・決めた後に要る作業を表にしてある。根拠にした文書・コード・外部の資料の場所を示す。
- 決めるのは indie なので、決定として書かない。ほかの個票の状態・本文・期限も変えない。
- もう決める必要が無い、または先に試さないと決められないものは、そう書いて理由を示す。
- 冒頭に、indie が 5 分で答えられる形（項目・お勧め・はい／いいえで答えられる問い）の一覧を置く。
- コード・文書・設定・`CHANGELOG.md` は変えない。調べられなかったことは「未確認」と書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 3 件の個票・関係する設計書・試験のコード・workflow と、外部の公式の資料を確かめた      |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 完了条件によりコード・文書は変えない。代わりに、選択肢とお勧めを「対応結果」にまとめた |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 個票の整形と静的検査を流した。親の検証は runner が行う                                 |

## 5. 対応結果

外部の資料と公開中のサイトは、すべて 2026-12-26 に確かめた。以下は判断の材料で、決定ではない。

### 5.1. indie への問い（5 分で答える一覧）

3 件とも、先に試さなくても今の材料で答えられる。期限があるのは PJR-3R8F（2026-12-31）だけである。

| No  | 項目     | お勧め                                                                                     | 問い（はい／いいえ）                                                                          | 「いいえ」のとき                                             |
| --- | -------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | PJR-3R8F | 案 D。今ある Vitest の `test:agent` を土台にし、Promptfoo は対話の出来を採点するときに足す | オーケストレーターの検証は、今の `test:agent`（Vitest）を採用として決めてよいか               | Promptfoo を先に試す todo を起こし、期限を延ばす             |
| 2   | PJR-MXQB | 案 A。型は PJR-JB6S で `dss` として作成済みなので、そのとおりに決めて閉じる                | デザインのルールは `dss` で定め、ワイヤーフレームは文書にせず試作で作る、と決めて閉じてよいか | 残したい論点（例: ワイヤーフレームの型）を個票に書く         |
| 3   | PJR-PST5 | 案 A。GitHub Pages の公開のまま、閲覧の認証は付けない                                      | 2 つの文書サイトは誰でも読める公開のままとし、認証は付けない、と決めて閉じてよいか            | 隠したい文書の範囲を先に決める（リポジトリの公開範囲も含む） |

### 5.2. PJR-3R8F: オーケストレーターを検証する道具

| 観点               | 内容                                                                                                                                                                                                                                                            |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| いまの状態         | 案 D の最小検証は済み、`npm run test:agent` で流せる。2026-11-26 の結果は 5 回中 4 回合格、合計 154 秒、約 0.83 USD。不合格の 1 回は試験の環境の権限の不足による。残るのは採否だけ                                                                              |
| 決めないと困ること | 試験を足す先が決まらず、Quick Start の 1 本から増やせない。オーケストレーターの本文を変えたとき、承認の前に状態を変えないことの確かめが手作業に頼る                                                                                                             |
| お勧め             | 案 D。Promptfoo（案 A）は、対話の出来の採点が要ると分かった時点で足す                                                                                                                                                                                           |
| 理由               | いちばん重い観点は、承認の前後の個票・イベント・Git の状態の正しさである。案 D はそれを既に機械で確かめている。ほかの案でも、この検査は自分で書くことになる                                                                                                     |
| 決めた後に要る作業 | (1) 個票に決定者・決定日・証跡を書いて閉じる。(2) 今の版で 5 回流し直す（下の「弱いところ」）。利用枠を使うため、ホスト側で行う。(3) 流す時期（例: 本文を変えたとき・リリースの前）と合格の線を決める。(4) シナリオを足す                                       |
| 根拠               | [[prj-0001:pjr-3r8f-orchestrator-agent-test-tool-selection]]、[[prj-0001:pjr-fnb7-orchestrator-test-minimal-check]]、`cli:tests/agent/orchestrator-quick-start.agent.test.ts`、`cli:tests/agent/helpers/orchestrator-scenario.ts`、`cli:vitest.agent.config.ts` |

選択肢の比較。版は npm・PyPI の最新である。

| 案  | 道具（版・ライセンス・料金）                                                                       | 利点                                                                                                                   | 欠点                                                                                                                                                 |
| --- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| D   | Vitest 5.1.2、MIT、無料。導入済み                                                                  | 状態の検査が動いている。依存が増えない。契約中の Claude のログインで動く                                               | 発言が固定で、対話の出来は採点しない。claude だけに対応し、シナリオは 1 本                                                                           |
| A   | Promptfoo 0.128.0、MIT。Community は無料、Enterprise は個別の見積もり                              | Claude Agent SDK と Codex SDK の provider が、会話の継続と手元のログインに対応する。モデルによる採点と模擬利用者がある | 状態の検査は自分で書く。模擬利用者は既定で Promptfoo 側のモデルを使い、telemetry も既定で有効（どちらも環境変数で止められる）。OpenAI の傘下に入った |
| B   | Inspect AI 0.3.298、MIT、無料（モデルの料金は別）                                                  | Claude Code を隔離した sandbox で動かせる                                                                              | Python 3.11 以上と sandbox が要る。モデルの通信は Inspect の provider を通るため、契約中のログインをそのまま使えない見込み（公式の明記は未確認）     |
| C   | DeepEval 4.3.7、Apache-2.0、無料。任意のクラウド（Confident AI）は無料枠あり、Starter は月 200 USD | 会話向けの採点の指標がそろう                                                                                           | Python 3.10 以上が要る。採点が中心で、状態の検査は自分で書く。telemetry は既定で有効（`DEEPEVAL_TELEMETRY_OPT_OUT=1` で止める）                      |

元の個票から変わった点と補足は次の 2 つで、どちらもお勧めを変えない。

- 案 A の懸念に「会話を続ける custom provider を自作する」とあるが、今は公式の provider がある。後から足す手間は小さくなった。ただし `--agent specdojo-orchestrator` と同じ起動の条件を再現できるかは未確認である。
- Claude の契約でログインして `claude -p` を使う分は、契約の利用枠から引かれる。0.83 USD は CLI が出力した額（`total_cost_usd`）で、別の請求が起きたとは限らない。

弱いところ（採用しても残る）:

- 5 回の 80% は回数が少なく、合格率の目安にしかならない。
- 試験の後に、仮の ID の食い違い（PJR-V8ND）の修正と、オーケストレーターの本文の作り直し（PJR-2QDY）が入った。その後に流した記録は、個票の中には見つからなかった。
- _ASSUMPTION_: 合格の線は「承認の前に状態を変えない検査は全回合格、起票まで通るのは 5 回中 4 回以上」が目安になる。前者は安全の決まりで、後者は環境で揺れるためである。採用の後に決めればよい。

外部の資料:

- Promptfoo: <https://registry.npmjs.org/promptfoo/latest>、<https://github.com/promptfoo/promptfoo>、<https://www.promptfoo.dev/pricing/>、<https://www.promptfoo.dev/docs/providers/claude-agent-sdk/>、<https://www.promptfoo.dev/docs/providers/openai-codex-sdk/>、<https://www.promptfoo.dev/docs/providers/simulated-user/>、<https://www.promptfoo.dev/docs/configuration/telemetry/>
- Inspect AI: <https://pypi.org/pypi/inspect-ai/json>、<https://github.com/UKGovernmentBEIS/inspect_ai>、<https://inspect.aisi.org.uk/agent-bridge.html>、<https://meridianlabs-ai.github.io/inspect_swe/claude_code.html>
- DeepEval: <https://pypi.org/pypi/deepeval/json>、<https://github.com/confident-ai/deepeval>、<https://deepeval.com/docs/data-privacy>、<https://www.confident-ai.com/pricing>
- Vitest: <https://registry.npmjs.org/vitest/latest>
- Claude の契約と `claude -p`: <https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan>

### 5.3. PJR-MXQB: 画面のルールの型

型を選ぶ判断は、実質もう要らない。indie が 2026-11-10 に型を作ることを求め、PJR-JB6S で完成しているためである。残るのは、決定の記録と close だけである。

| 観点               | 内容                                                                                                                                                                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| いまの状態         | `dss`（デザインシステム）の rulebook と sample があり、2026-11-11 の grade はどちらも pass 100。`uis` の rulebook は `dss` を案内し、ワイヤーフレームは文書として保守しないと書いてある。PJR-MXQB の個票だけが、型が無い前の記述のまま開いている |
| 決めないと困ること | 作業は止まらない。終わった問いが未決の一覧に残り、毎回の確認の手間になる                                                                                                                                                                         |
| お勧め             | 案 A                                                                                                                                                                                                                                             |
| 理由               | 個票の問い（新しい型にするか、試作で作るか）の両方に、今の rulebook が答えている。案 C を選ぶと、その rulebook の作り直しになる                                                                                                                  |
| 決めた後に要る作業 | PJR-MXQB に結論（`dss` の採用、証跡は PJR-JB6S）を書いて閉じる。新しい型の作業は無い                                                                                                                                                             |
| 根拠               | [[prj-0001:pjr-mxqb-gui-wireframe-design-rules]]、[[prj-0001:pjr-jb6s-design-system-kata]]、[[specdojo:dss-rulebook]]、[[specdojo:uis-rulebook]]、[[specdojo:deliverables-reference]]、[[specdojo:use-case-guide]]                               |

| 案  | 内容                                                             | 利点                                            | 欠点                                                                                                                   |
| --- | ---------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| A   | `dss` で定め、ワイヤーフレームは試作にする、と決めて閉じる       | 今の型と文書のまま変更が要らない                | 実際の GUI で `dss` を使った例は見つけていない。使いにくければ rulebook の手直しを別に起こす                           |
| B   | 実際の GUI で `dss` を 1 本書くまで開いておく                    | 使い勝手を見てから決められる                    | 型を分けるかの問いと、rulebook の出来の確かめが混ざる。終わる時期が決まらない                                          |
| C   | ワイヤーフレームの型も作る、またはデザインツールの図を正本にする | 図で合意しやすい。Figma は無料の Starter がある | `uis`・`dss`・試作のほかに保守する正本が増え、今の rulebook と食い違う。Figma の有料の Full の席は月 16 USD からである |

`dss` を初めて使う候補は specdojo-lp である。色・文字・角丸・影の値は `src/styles/global.css` にあり（色は仮の値と注記されている）、その `develop` に `dss` と `uis` の文書は無い。書くかどうかは prj-0002 の判断で、PJR-MXQB を閉じる条件にはしない。値を道具の間で受け渡すときは、Design Tokens の仕様 2025.10 が安定版として使える。今の決定には要らない。

外部の資料: <https://www.figma.com/pricing/>、<https://www.designtokens.org/tr/2025.10/format/>、<https://github.com/specdojo/specdojo-lp>

### 5.4. PJR-PST5: 文書サイトの閲覧の認証と配信

構築環境・配信先・公開範囲は、もう決める必要が無い。PJR-56GF で決まり、2 つのサイトが公開済みである。残る問いは閲覧の認証だけである。

| 観点               | 内容                                                                                                                                                                                                                                                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| いまの状態         | docs.specdojo.org と projects.specdojo.org を GitHub Actions で組み立て、GitHub Pages で公開している。ログイン無しで読める。元の specdojo-cli・specdojo-specdojo・specdojo-lp・specdojo-vscode も public である                                                                                                      |
| 決めないと困ること | 公開は止まらない。4 つの設計・運用の文書と `ifx-index.yaml` が「認証は PJR-PST5 で扱う」のまま残る。隠すべき文書があるなら、その間も読める状態が続く                                                                                                                                                                 |
| お勧め             | 案 A。private の文書や、社外の人・取引先の情報を載せることになったら、案 C を軸に見直す                                                                                                                                                                                                                              |
| 理由               | 元の文書が public の Git にある限り、サイトだけに認証を付けても GitHub で同じ内容を読める。認証で隠すには、先にリポジトリを private にする判断が要る。案 A は追加の費用も運用も無い                                                                                                                                  |
| 決めた後に要る作業 | (1) PJR-PST5 に結論を書いて閉じる。(2) `cnd-specdojo`・`ifd-specdojo`・`tsd-docs-site-hosting`・`opr-docs-site-publishing`・`ifx-index.yaml` の「PJR-PST5 で扱う」を、認証を持たない決定と見直す条件に直す todo を起こす。案 B〜D なら、リポジトリの公開範囲を変える作業と、案ごとの DNS・配信先・契約の変更が加わる |
| 根拠               | [[prj-0001:pjr-pst5-docs-site-auth-and-delivery]]、[[prj-0001:pjr-56gf-project-docs-site]]、[[cnd-specdojo]]、[[ifd-specdojo]]、[[tsd-docs-site-hosting]]、[[opr-docs-site-publishing]]、`.github/workflows/publish-project-docs.yml`、`cli:.github/workflows/deploy.yml`                                            |

| 案  | 内容                                                                    | 料金                                                    | 利点                                                                                                  | 欠点                                                                                                                                                          |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A   | GitHub Pages のまま、認証なし                                           | 0 USD（public のリポジトリ）                            | 変更が無い。製品の文書を誰でも読める                                                                  | project の文書も誰でも読める。サイトの大きさ 1 GB、転送量の目安 月 100 GB の上限がある                                                                        |
| B   | GitHub Pages の前に Cloudflare Access を置く                            | 50 人まで 0 USD、従量の契約は 1 人 月 7 USD             | 配信の workflow を変えずに済む                                                                        | DNS を proxy に替える必要がある。Access は迂回を防ぐために配信元での検証を求めるが、静的配信の Pages ではできず、直接つなぐ抜け道が残る見込み（実機は未確認） |
| C   | projects.specdojo.org だけを Cloudflare Workers へ移し、Access を付ける | 静的ファイルの配信は 0 USD。Access は B と同じ          | 配信元も Cloudflare になり、B の抜け道を避けやすい。specdojo-lp が Workers で動いており、経験を使える | リポジトリも private にしないと意味が無い。配信の作り直しが要る。無料の枠は 1 版 20,000 ファイル・1 ファイル 25 MiB まで（今のサイトのファイル数は未確認）    |
| D   | GitHub Enterprise Cloud の非公開の Pages                                | 1 人 月 21 USD（月 4 USD の Team では非公開にできない） | GitHub の読み取り権限がそのまま閲覧の権限になる                                                       | private か internal のリポジトリが要る。閲覧する人の全員に GitHub の読み取り権限が要る                                                                        |

一部だけを隠したいときは、認証を足すより、その文書を private のリポジトリへ分けて組み立てに入れないほうが小さく済む。今の workflow も private の specdojo-assets を取り出していない。すでに公開した内容は、後から非公開にしても、取得済みの写しまでは消せない。

外部の資料:

- GitHub: <https://github.com/pricing>、<https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>、<https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites>、<https://api.github.com/orgs/specdojo/repos>
- Cloudflare: <https://www.cloudflare.com/plans/zero-trust-services/>、<https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/>、<https://developers.cloudflare.com/workers/configuration/routing/workers-dev/>、<https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/>、<https://developers.cloudflare.com/workers/platform/limits/>
- specdojo-lp の配信: <https://github.com/specdojo/specdojo-lp/blob/develop/docs/ja/product/030-architecture/020-infrastructure/tsd-cloudflare-workers.md>

### 5.5. 未確認の点と申し送り

- 料金は公式のページの表示の額で、税・為替・年払いの条件は確かめていない。
- Promptfoo・Inspect AI・DeepEval と、Cloudflare Access・非公開の Pages は、実際に動かしていない。
- 認証とは別の気づき: `_github-pages-challenge-specdojo.specdojo.org` の TXT は、2026-12-26 も公開の DNS に無かった（<https://dns.google/resolve?name=_github-pages-challenge-specdojo.specdojo.org&type=TXT>）。GitHub の画面で Verified かは未確認である。独自ドメインの乗っ取りを防ぐ設定で、[[tsd-docs-site-hosting]] の「未決事項」にある。どの案でも、利用者が確かめるとよい。
- ほかの個票・コード・文書・設定・`CHANGELOG.md` は変えていない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
- 判断の対象: [[prj-0001:pjr-3r8f-orchestrator-agent-test-tool-selection]]、[[prj-0001:pjr-mxqb-gui-wireframe-design-rules]]、[[prj-0001:pjr-pst5-docs-site-auth-and-delivery]]
