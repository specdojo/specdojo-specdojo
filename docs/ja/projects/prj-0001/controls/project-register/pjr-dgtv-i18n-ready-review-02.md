---
specdojo:
  id: prj-0001:pjr-dgtv-i18n-ready-review-02
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T16:28:53Z"
  completed_at: "2026-12-22T20:24:05Z"
  conclusion: 第 02 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-DGTV ready の英語版を別の種類の agent がレビューする（第 2 組／12）

## 1. 概要

claude が訳した第 2 組の 2 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 2 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 2 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/exec-config-guide.md`
  - `cli:docs/en/specdojo/guides/exec-worktree-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                 | 担当  | 状態 | メモ                                                                                |
| --- | ------------------------------------ | ----- | ---- | ----------------------------------------------------------------------------------- |
| 1   | 対象2件を原文と全文照合              | codex | done | 文ごと、表のセルごと、図・コードの訳した行ごとに確認し、意味・範囲を修正            |
| 2   | 英語だけの全文通読と差分の再照合     | codex | done | 条件の係り先、主体、直訳表現を修正し、修正箇所を原文で再確認                        |
| 3   | 用語・章参照・構造・整形を確認       | codex | done | 構造検査は error / warning とも0件。構造テストは親 runner の `cli:test-docs` が実施 |
| 4   | 対比・共通ルール案・原文の論点を記録 | codex | done | 以下に記録。登録簿の状態と result は runner が管理                                  |

## 5. 対応結果

### 5.1. 対象とレビュー方法

claude が訳した第2組を codex がレビューした。CLI の開始時 HEAD は `95e80ed87f83a669f0b423e164e3dd4de2ddfa2f` で、PJR-YT7B の英訳を取り込んだ履歴を確認した。原文・修正前の英訳・翻訳標準・用語集はこの版を基準にした。

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 原文1,169行・英訳1,171行。翻訳元ハッシュは `aa290f40b55e16b2af9a5a26223f67420c4dca41ee7ded1e52a84d5464c3ff4c`。
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 原文406行・英訳408行。翻訳元ハッシュは `afbf9ea0a18938a805558d17623ac5516b59b474e488cb55f2d5c90343023d01`。

PJR-480W §5.8 に従い、全文の文単位照合（表はセル単位、図・コードは訳した行単位）、英語だけの全文通読、修正差分の原文再照合を行った。主体・動作・強さ・条件・例外・数値・範囲・抜け・追加を確認した。コマンド・ID・コードの非翻訳行の保持は構造検査でも確認した。行数は空行・frontmatter・コードを含む規模の目安。

### 5.2. 意味・範囲の修正対比

| 文書・場所         | 原文（抜粋）                                              | 直す前                                                                                                  | 直した訳                                                                                                        | 判断                                                                               |
| ------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| config §2 `agent`  | CLI の stage override に次いで優先                        | Takes priority next to the stage override of the CLI                                                    | Takes priority immediately after the CLI stage override                                                         | 優先順位の前後を明示                                                               |
| config §6.3.5      | …がある場合と、approach の無い plan の本文が…参照する場合 | It is regarded as a target when there is …, and when the body of a plan without an approach refers to … | A product repository is regarded as a target when …, or when the body of a plan without an approach refers to … | 対象とする2つの代替条件を AND と読ませない。各フィールドとパスは保持               |
| config §7.2 手順4  | `templates/<provider>/agents/` の役割ごとの定義を…配置し  | place the definitions per role in `templates/<provider>/agents/` with                                   | install the role definitions from `templates/<provider>/agents/` with                                           | 配布元と配置先の取り違えを解消                                                     |
| config §8.4 見出し | 親 runner が実行する設定と Git 状態の変更ガード           | Guard against changes to settings executed by the parent runner and to the Git state                    | Guard against changes to settings used by the parent runner and to the Git state                                | 設定ファイル自体を実行するという誤読を避ける。対象は本文の保護設定一覧に従う       |
| worktree §2.5      | 完了まで scheduler lock とタスク統合の排他を保持          | the scheduler lock and the exclusion of task integration are held until they are completed              | holding the scheduler lock and maintaining exclusive access for task integration until both operations finish   | 統合の除外ではなく同時実行の排他を表す。merge と dist 更新の両方が完了するまで保持 |

### 5.3. 英語通読・用語・記法

読みやすさだけの修正は config 10箇所、worktree 3箇所（文・句単位）。条件節の語順、ロックの主体、再診断の例外、構造化フィールドの説明、optional、役割単位の例外、イベント並べ替え後の直前状態を読みやすくした。

これに加え config §3 のモデルを `agent model` とし、`gl-setup` の用語に合わせた。初回の構造検査の warning は「モデル」が13回出るが `agent model` が無いという1件で、agent が利用するモデルの意味に当たるため採用した。修正後は warning 0件。config §8 の `done_criteria` はインラインコードで囲んだ。

両文書に日本語の残存はない。日本語原文・翻訳標準・用語集・CHANGELOG・保護設定は変更していない。英訳の `status: draft` と翻訳元の版を保持した。一時ファイルは作成していない。

### 5.4. 章参照と未翻訳の参照先

英語版がある章参照は、exec operation guide の `Joining a running register worktree execution later`、`Executing and recovering the executor / reporter pipeline`、`Returning a blocked task`、`Resuming a register execution`、対象文書内の `commit`・`prepare`・`Recording complete / block`・`Merging the base branch`・`Allowlist of what is committed` などを実際の英語見出しと照合した。参照先の章名に合わせる追加修正は不要だった。

次の参照先は現時点で英語版がなく、追加時に表示名・章名を再照合する（例示の `[[id]]` は除く）。

- config: [[specdojo:approach-reference]]、[[specdojo:command-reference-grade]]、[[specdojo:exec-watch-guide]]、[[specdojo:schedule-design-guide]]、[[specdojo:template-authoring-standard]]、[[sysd-antigravity-agent-settings]]。
- worktree: [[specdojo:command-reference-exec]]、[[specdojo:git-branching-standard]]、[[specdojo:multi-repository-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:specdojo-config-reference]]。

### 5.5. 共通ルール案と原文の論点

翻訳標準への追加案: 両文書の「排他」は、処理を除外する意味の exclusion と区別し、ロックが防ぐ同時実行と保持期間を説明する。config §4 と worktree §2.5 が該当する。標準自体は変更していない。

原文の確認候補（翻訳で修正・補完していない）:

| 原文の場所              | 論点                                                                                                                      | 次のアクション                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| config §5.3.2 と §5.3.3 | 前者は `id`・`repo` 以外のキーを設定エラーとする一方、後者は `paths`・`parallel`・`related` を許可している                | 日本語側で、設定エラーとなる余分なキーの範囲を確認する |
| config §8.5             | 読込時検証は `agent-members.schema.yaml` を指すが、再検証のパターン同一性は `pm-members.schema.yaml` の `nickname` を指す | 日本語側で、2つの schema の参照が意図どおりか確認する  |

### 5.6. 検証と申し送り

対象2件の Prettier 整形、Markdown lint、translation-structure が成功した。構造検査は error 0・warning 0件。`cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ね、executor では重複実行していない。カタログ検証も終了コード0で成功した。対象外のプロダクト文書の参照不足などの warning があり、設定・カタログは変更していない。

英訳追加時の章参照の再照合と、日本語側の確認候補は §5.4・§5.5 を後続作業の入力とする。本タスクの翻訳修正に未解決判断はない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[gl-common|用語集（共通）]]
- [[gl-execution|用語集（実行）]]
- [[gl-setup|用語集（導入と設定）]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]
