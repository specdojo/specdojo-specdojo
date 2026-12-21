---
specdojo:
  id: prj-0001:pjr-pjhr-fix-needs-work-architecture-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-21T14:11:19Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:03:13Z"
  conclusion: アーキテクチャと運用の 11 文書を実物と照らして直し、直さない指摘には理由を残した。
---

# PJR-PJHR 採点で needs-work のアーキテクチャと運用の文書を直す

## 1. 概要

C4・基盤・運用手順の 11 文書を、採点の指摘と実物に照らして直す

## 2. 入力

- 数えた結果（2026-12-21 22:59、`grade list --target deliverable --verdict needs-work`）: 42 件。プロダクトの文書 34 件を 3 つの todo に分け、prj-0001 のプロジェクトの文書 8 件は、人が決めた内容を含むため外した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次の文書だけとする。

- `cli:docs/ja/product/030-architecture/010-c4/cpd-specdojo-cli.md`
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server-usage.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx.md`
- `cli:docs/ja/product/090-operations/opr-agent-cli-update.md`

直し方:

- 先に、文書ごとの採点の記録（project の grade の結果の置き場にある、文書の ID の名前の YAML）を読む。指摘を今の本文・型（rulebook）・実装と照らし、当たるものだけを直す。当たらない指摘は、文書ごとに理由を対応結果に書いて直さない。
- 重い指摘（major 以上）は、直すか、直さない理由を 1 件ずつ書く。軽い指摘は、読み手が判断を誤る食い違いと、事実の誤りを優先する。
- 書いてあることが実装と違えば、`cli:src/` と設定の実物を確かめ、確かめた場所を対応結果に書いてから本文を合わせる。実装の側が誤りに見えるときは、本文を変えずに対応結果へ書く。
- 決まった方針・業務の決め方・ID・見出しの構成は変えない。人の判断が要るものは `_UNDECIDED_` か対応結果に残し、推測で決めない。
- 指摘に応じて文を足すより、重複と再掲を減らす。全体の文字数を増やさないことを目安にする。
- `status` は変えない。型・`src`・範囲の外の文書は変えない。型の側が原因なら文案を対応結果に書く。`CHANGELOG.md` は変えない。
- 整形と lint・参照の検査を流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                         |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 採点の記録 11 件を、今の本文・型・実装と照らす | ARC  | done | 多くは 2026-11-14 以前の採点で、その後に直っている指摘がある |
| 2   | 11 文書を直す                                  | ARC  | done | `status`・ID・見出しの構成は変えていない                     |
| 3   | 整形・Markdown の lint・カタログの検査を流す   | ARC  | done | 結果は「対応結果」                                           |
| 4   | 直した文書を再採点する                         | QE   | open | executor は採点を実行できない。統合の後に grade で行う       |

## 5. 対応結果

### 5.1. 直した内容

| 文書                            | 直した内容                                                                                                                                                                                        | 確かめた場所                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `cpd-specdojo-cli`              | 「実装は未確認」としていた配置と依存を、実装と照合して書いた。詳細の正本を実在する文書とファイルへつないだ                                                                                        | `cli:src/commands/cli-program.ts`、`cli:src/` の catalog・schedule・exec・register・routine・docs・shared |
| `cxd-specdojo`                  | 未作成としていた 2 つの連携仕様をつなぎ、Git の呼び出しが push・fetch を含むことを書いた                                                                                                          | `cli:src/git/`、`cli:src/register/branch-push.ts`、`cli:src/routine/sync.ts`                              |
| `tsd-docs-site-hosting`         | projects.specdojo.org の CNAME が無いという古い未決事項を消し、確かめのコマンドを 2 サイト分にした                                                                                                | PJR-56GF の完了の記録、2 つのリポジトリの workflow                                                        |
| `tsd-home-mac-dev-server-usage` | 公開していないポート 5174・5175 を消し、文書サイトの起動場所と helper の切り分けを直した。Antigravity CLI を足した                                                                                | `.devcontainer/devcontainer.json`、`cli:package.json`                                                     |
| `tsd-home-mac-dev-server`       | 存在しないリポジトリの場所を直し、自前の helper の全文を配布の本体を呼ぶ形に替えた。初期確認に期待結果と失敗時の行き先を付けた。named volume・Antigravity CLI・`tmux.conf` の説明を実物に合わせた | `.devcontainer/`、`.specdojo/host/devcontainer-tmux.sh`                                                   |
| `tsd-index`                     | 版と正本、適用範囲の列を足した。Vitest・ESLint・D2 と、使っている 5 つの agent CLI を足した                                                                                                       | `cli:package.json`、`cli:packages/`、`cli:.devcontainer/install-d2.sh`                                    |
| `tsd-ollama-opencode`           | 設定例を `opencode.json` の実物に合わせ、存在しない `edit-agent` を使う確認を直した                                                                                                               | `opencode.json`、`.opencode/agents/`、`.specdojo/agent-members.yaml`                                      |
| `tsd-ollama`                    | 最終判断を agent に割り当てる記述を直した。リポジトリに無い plist への参照を本文の plist に替えた。`/api/tags` で環境変数の反映まで分かるという誤りを直した                                       | リポジトリのファイル一覧、[[prj-0001:pjr-r2r4-pre-split-audit]]                                           |
| `tsd-omlx`・`tsd-omlx-opencode` | 最終判断・最終レビューの記述を直し、採否は人が行うと書いた。版を固定しないことと更新後の確認を足した。比較項目の再掲と、表と重なる図を消した                                                      | `opencode.json`、project と cli の `package.json`                                                         |
| `opr-agent-cli-update`          | Codex を npm で更新する誤りを直し、CLI ごとの導入元・更新・版の確認を表にした。再作成で維持される範囲、合格条件、戻し方を実物に合わせた                                                           | `.devcontainer/post-create.sh`、`cli:tools/update-agent-clis.mjs`                                         |

本文の文字数は 11 文書の合計で 139,505 から 141,186 へ、1,681（約 1.2%）増えた。`tsd-index` の列の追加と、`opr-agent-cli-update` の誤りの訂正と必須項目の追加による。目安は満たしていない。

### 5.2. 重い指摘の処置

「共通標準」は、`tsd`・`opr` の型が、承認・役割・未決の引き継ぎ・`status` を [[specdojo:document-metadata-standard]] とメンバー定義に従うとしていることを指す。文書ごとに承認者・担当・公開の判断・登録簿への転記・`ready` の条件を再掲しない。

| 文書                            | 直した指摘                                                                                                                                                                                                                                                                                                                   | 採点の後に解消済み                                                                                                                                           | 直さない指摘と理由                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cpd-specdojo-cli`              | なし                                                                                                                                                                                                                                                                                                                         | F017: 目印は残っていない                                                                                                                                     | F002・F004: 判断者・時期・登録の要否は共通標準に従う。対象だった論点の 2 件は照合して解消した。F007: 価値は概要の [[prj-0001:prj-overview]] を正とし、エンジンごとに再掲しない                                                                                                                                                                                |
| `cxd-specdojo`                  | なし                                                                                                                                                                                                                                                                                                                         | F005: 目印は残っていない                                                                                                                                     | なし                                                                                                                                                                                                                                                                                                                                                          |
| `tsd-docs-site-hosting`         | F007: ライブラリの選定が無いことと Action の版の現状を書いた                                                                                                                                                                                                                                                                 | なし                                                                                                                                                         | F007 のうちライセンス・版の方針と検証環境は人の判断なので、未決事項に残した                                                                                                                                                                                                                                                                                   |
| `tsd-home-mac-dev-server-usage` | F001・F007・F008・F019: tmux を使う理由を冒頭に書いた                                                                                                                                                                                                                                                                        | なし                                                                                                                                                         | F002・F003・F004・F006・F021: 共通標準。F012・F016: 版とライセンスは未確認で、方針は人の判断。F017: テストと CI は `tsd-index` から辿る                                                                                                                                                                                                                       |
| `tsd-home-mac-dev-server`       | F010: `sysd-antigravity-agent-settings` を `based_on` に足した。F015・F017: 初期確認に期待結果と失敗時の行き先を付けた                                                                                                                                                                                                       | なし                                                                                                                                                         | F010 のうち `ifd-specdojo`: `based_on` は任意で、直接の根拠にしていない。F002・F003・F006・F021: 共通標準。F012・F016・F018: 版とライセンスは未確認で、方針は人の判断。テストと CI は `tsd-index` から辿る                                                                                                                                                    |
| `tsd-index`                     | F006・F009: 版・適用範囲・ライセンスの正本を書いた。F008・F010・F011: Vitest と CI の正本を書いた。F015: 改訂の契機を書いた                                                                                                                                                                                                  | F005・F007: 版は `cli:package.json` と一致している                                                                                                           | F001・F002・F003・F009・F010 のうち選定理由と承認の根拠: 記録が見つからず、推測で書かない。F012: 共通標準                                                                                                                                                                                                                                                     |
| `tsd-ollama-opencode`           | F009・F011: 設定例を実物に合わせた。F004・F014: 名前を替えるときに合わせる先を書いた。F013・F016・F020: `opencode run --model` と期待結果に替えた。F021 のうち期待結果                                                                                                                                                       | F012・F015・F018・F019・F022・F023: 誤記のモデル名は残っていない                                                                                             | F001・F024: 共通標準。F007: 選定理由は本文の「接続方式」にある。F010・F021 のうち版とライセンス: 未確認で、方針は人の判断。F017: `tsd-index` から辿る                                                                                                                                                                                                         |
| `tsd-ollama`                    | F003・F024: 採否と承認は人が行うと書いた。F005・F006: Linux と Windows を対象外にした。F014: 元モデルの更新後の作り直しと確認を書いた。F015: `ollama ps` で確かめる手順にした。F018: `part_of` を足した                                                                                                                      | なし                                                                                                                                                         | F002・F008・F011・F017: 必要な資源・ライセンス・採否の基準は未確認で、推測で書かない。F004・F009・F022: 共通標準。F007: 使用が任意であることは冒頭にあり、価値は `prj-overview` を正とする。F010: `based_on` は任意で、`ifd-specdojo` を直接の根拠にしていない。F016: 完了条件の対応表は本文に置かない                                                        |
| `tsd-omlx-opencode`             | F019: 採否と承認は人が行うと書いた                                                                                                                                                                                                                                                                                           | F012・F016 のうち認証ヘッダー: `tsd-omlx` の確認手順にある                                                                                                   | F001・F007・F008: 目的と選定理由は `tsd-omlx` の冒頭と「モデルの選定」を正とする。F002・F013・F015・F017: 採否の閾値と既定モデルの決定は人の判断。F006・F009: 共通標準。F011・F014・F016 のうち版とライセンス: 未確認。テストと CI は `tsd-index` から辿る                                                                                                    |
| `tsd-omlx`                      | F003・F021: 採否と承認は人が行うと書いた。F011・F018: 版を固定しないことと更新後の確認を書いた                                                                                                                                                                                                                               | F005・F010 のうち参照先が無いこと: `ifd-specdojo` は作成済み。F013: 設定箇所・保存先・再起動の要否は本文にある。F014 のうち chat completion の手順と期待結果 | F005・F010 のうち `based_on`: 任意で、直接の根拠にしていない。F002・F008・F011・F017・F019: ライセンス・閾値・実機の性能は未確認で、方針は人の判断。F004・F009: 共通標準。F006: 目的は冒頭にある。F014 の残り: 並列とメモリの見方は「並列実行」「メモリ配分と監視」にある。F016: 対応表は本文に置かない                                                       |
| `opr-agent-cli-update`          | F010・F011・F013・F014・F015・F017・F034: 導入元と更新方法を実物に合わせた。F012: 再作成で入れ直される範囲を書いた。F007・F016・F018・F020: 更新前後の記録と合格条件を書いた。F019・F028・F029・F035: 識別子・保管期間・参照権限と provider 別の参照先を書いた。F022: 時間帯・使用手段を書いた。F025: 保存先の一覧へつないだ | なし                                                                                                                                                         | F001・F002・F003・F005・F008・F032: 共通標準。F004・F009: `opr-index` は未作成で、未作成の影響（連絡先・承認者・優先度が未定）を適用範囲の表に書いた。F022・F023・F027・F033 のうち連絡先・優先度・承認者・判断者: 人の判断なので `opr-index` の整備まで残す。F024: 確認先は「アラート対応手順」にあり、優先度と同時に決める。F025 のうち演習: 要否は人の判断 |

軽い指摘は、事実の誤りと読み手が迷う食い違い（呼称の揺れ、用途名の揺れ、削除手順の位置、重複）を優先して直した。

### 5.3. 検査

- `prettier` の整形と `markdownlint` を対象文書に流し、指摘は無い。
- `npx specdojo catalog validate --project prj-0001` は全カタログが OK で、対象文書への警告は無い。
- 外部のコマンド（Mac での plist・helper、agent CLI の更新、`dig`・`curl` での公開サイト）は実行していない。

### 5.4. 残課題

人の判断が要るもの:

- ローカル LLM と自宅サーバの版・ライセンスの方針、oMLX の採否の閾値。
- agent CLI 更新の承認者・連絡先・障害の優先度（`opr-index`・`opd-index` の整備）。
- 公開サイトの verified domain の確かめ、Action の版の固定、検証環境の要否。

範囲の外で見つけたもの:

- [[ifx-cmd-git-cli]] と [[ifx-cmd-github-cli]] は「SpecDojo は push・fetch を呼ばない」とするが、`cli:src/register/branch-push.ts`・`cli:src/routine/sync.ts`・`cli:src/git/guarded-push.ts` は呼ぶ。連携仕様の更新が要る。
- [[cnd-specdojo]] と [[ifd-specdojo]] は、作成済みの `ifx-cmd-git-cli` を未作成としている。
- [[ifd-specdojo]] と [[opr-docs-site-publishing]] に、projects.specdojo.org の公開前の記述が残る。
- [[sysd-opencode-agent-settings]] のモデルの表に、Gemma 4 26B と oMLX のモデルが無い。
- カタログの `opr-agent-cli-update` の概要に Antigravity CLI が無い。
- `gemma4:26b-mlx-work-128k` は `opencode.json` と `.specdojo/agent-members.yaml` にあるが、作り方の値が記録に見つからず、`tsd-ollama` に書いていない。

## 6. 関連ドキュメント

- 直した文書: [[cpd-specdojo-cli]]、[[cxd-specdojo]]、[[tsd-docs-site-hosting]]、[[tsd-home-mac-dev-server-usage]]、[[tsd-home-mac-dev-server]]、[[tsd-index]]、[[tsd-ollama-opencode]]、[[tsd-ollama]]、[[tsd-omlx-opencode]]、[[tsd-omlx]]、[[opr-agent-cli-update]]
- 型: [[specdojo:tsd-rulebook]]、[[specdojo:tsd-index-rulebook]]、[[specdojo:opr-rulebook]]、[[specdojo:cpd-rulebook]]、[[specdojo:cxd-rulebook]]
- 根拠: [[prj-0001:pjr-56gf-project-docs-site]]（projects.specdojo.org の公開）
