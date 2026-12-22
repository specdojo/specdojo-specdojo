---
specdojo:
  id: prj-0001:pjr-akcr-i18n-ready-review-04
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
  registered_at: "2026-12-22T16:29:02Z"
  completed_at: "2026-12-22T20:25:21Z"
  conclusion: 第 04 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-AKCR ready の英語版を別の種類の agent がレビューする（第 4 組／12）

## 1. 概要

claude が訳した第 4 組の 5 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 4 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 5 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/routine-operation-guide.md`
  - `cli:docs/en/specdojo/guides/schedule-design-guide.md`
  - `cli:docs/en/specdojo/guides/schedule-operation-guide.md`
  - `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`
  - `cli:docs/en/specdojo/guides/track-design-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                                               |
| --- | ---------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------- |
| 1   | 5 件の全文を原文と照合する               | DEV  | done | 文・表のセル・図とコードの翻訳行を確認し、意味・範囲と用語を修正                   |
| 2   | 英語だけで通読し、修正差分を再照合する   | DEV  | done | 読みやすさを修正し、数値・条件・例外・規則の強さを再確認                           |
| 3   | 章参照・用語・構造・整形を確認する       | DEV  | done | 構造検査は error 0。警告の判断と未翻訳の参照先は下記。構造テストは親 runner が実行 |
| 4   | 対比・共通ルール案・原文の論点を記録する | DEV  | done | 対応結果へ記録。result の記入は reporter と runner が担当                          |

## 5. 対応結果

### 5.1. 範囲と実施方法

claude による第 4 組の英訳を codex がレビューした。CLI の開始 HEAD は `2d6cd3687e8beedd6286de12d61a35723c7e1e13` で、ローカル `feature/v0.20.0-i18n` と一致した。runner のタスク用 worktree で作業した。

[[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W のレビュー手順]]に従い、以下の全文を文ごと、表のセルごと、図とコードの翻訳行ごとに照合した。続いて原文を見ずに英語だけで通読し、修正差分を原文と再照合した。コマンド・ID・数値・条件・例外・構造を保持し、日本語の残留がないことも確認した。日本語原文・用語集・翻訳標準・CHANGELOG・設定は変更していない。

| 文書（CLI の `docs/en/specdojo/guides/` 配下） | 原文行数 | 英訳行数（開始時） | 確認範囲                                            | 読みやすさだけの修正件数 |
| ---------------------------------------------- | -------- | ------------------ | --------------------------------------------------- | ------------------------ |
| `routine-operation-guide.md`                   | 400      | 402                | 全文、Job review、lease、cron、due、exec-cycle      | 5                        |
| `schedule-design-guide.md`                     | 487      | 489                | 全文、表・Mermaid・反復・ID・pipeline・profile・CPM | 4                        |
| `schedule-operation-guide.md`                  | 229      | 231                | 全文、自動・手動・復旧・記帳・plan 検査             | 3                        |
| `specdojo-overview-guide.md`                   | 344      | 346                | 全文、図・PDCA 表・目的別参照一覧                   | 2                        |
| `track-design-guide.md`                        | 215      | 217                | 全文、対応表・実行順序・逆順着手                    | 3                        |

行数は空行・frontmatter を含む規模の目安。読みやすさの件数は修正した文または箇条書き単位で数え、以下の意味・用語の修正と整形は含めない。

### 5.2. 意味・範囲・用語の修正

以下は変更箇所の対比であり、対訳用語集ではない。

| 文書・場所                 | 原文（抜粋）                                                       | 直す前の訳                                                                           | 直した訳                                                                                             | 種類・理由                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| routine §2                 | repository key は Git 共通ディレクトリの実パス                     | The repository key is the SHA-256 of the real path of the Git common directory       | The repository key is the real path of the Git common directory                                      | 追加: 原文にない SHA-256 の具体化を削除。原文の論点は §5.5                                                                   |
| overview §3                | exec の worktree 実行でリポジトリごとに統合します                  | integrates the repositories declared in `repos` one by one                           | integrates changes separately for each repository declared in `repos`                                | 範囲: リポジトリ別の統合を、直列処理の指定として読ませない                                                                   |
| overview §1.1              | 人の確定／推測を人が確かめて確定し                                 | confirmation by people / have people check the guesses and determine what is correct | human finalization / have people check and finalize the inferred content                             | 意味・用語: 確認と文書の確定を区別し、翻訳標準の finalize に合わせる                                                         |
| track §2.3                 | 複数トラックで分担または再修正できます                             | Multiple tracks may share, or rework, the deliverables of one domain.                | Multiple tracks may divide the work on, or rework, the deliverables of one domain.                   | 意味: 成果物の共有と作業の分担を区別                                                                                         |
| schedule design §3.3・§3.5 | 実装エビデンスは…調査入力／実装エビデンス                          | Implementation evidence is an input for investigation / implementation evidence      | Implementation evidence references are inputs for investigation / implementation evidence references | 用語: DCT の調査入力は用語集の `englishName` に合わせる。完成版と証拠内容の照合を述べる箇所は implementation evidence を維持 |
| track §1.1・§2.3           | フェーズ構成・ゲート・横断整理／作成ワークフロー・ゲート・完了判断 | phase structure, gates / creation workflow, gates                                    | phase structure, phase gates / creation workflow, phase gates                                        | 用語: strategy の同期地点は用語集の phase gate。一般的な判断ゲートは従来の表現を維持                                         |

schedule design §2.4 の「28 文字以内なら `id:` を省略し、自動導出」は、任意と解さず原文の指示どおり命令形を維持した。規則の強さを変える修正はない。

### 5.3. 章参照と用語警告

英語版のある参照先の章名と、同一文書内で名前を挙げた章名を照合した。exec の `Interruption, correction, and re-execution`・`Choosing the execution location and the target track`・`Handling of the working tree at commit and integration`・`Returning a blocked task`・`Choosing an execution path`、register の `Approving the done criteria and putting an item in the night queue`・`Managing the work of a track with an epic and child todos` が一致した。対象間の `Schedule files`・`Generation flow`・`Task ID`・`Repetition of phase_sets` なども一致し、見出しの変更は不要だった。

構造検査の用語警告は 5 件から 3 件になった。残る警告は次の理由で変更しない。

- schedule design の「いつ」: 用語集は業務イベントの章名 when it happened。本書は計画の時点を指すため when を維持する。
- overview の「起票」: file は filing の動詞形で、翻訳標準が許容する語形変化。
- track の「モデル」: 業務モデルなどの名前であり、agent model ではない。

本文で参照するが英語版のない文書は次のとおり。各英訳の追加時に章名・カテゴリ名を再照合する。

- routine: [[specdojo:command-reference-deliverables]]、[[specdojo:command-reference-exec]]、[[specdojo:command-reference-grade]]、[[specdojo:exec-watch-guide]]、[[specdojo:job-definition-standard]]、[[specdojo:job-sequence-guide]]、[[sysd-job-execution]]。
- schedule design: [[specdojo:approach-reference]]、[[specdojo:command-reference-deliverables]]、[[specdojo:command-reference-exec]]、[[specdojo:dct-rulebook]]、[[specdojo:document-metadata-standard]]、[[specdojo:needs-to-implementation-philosophy]]。
- schedule operation: なし。
- overview: [[specdojo:approach-reference]]、[[specdojo:deliverables-reference]]、[[specdojo:directory-layout-reference]]、[[specdojo:document-metadata-standard]]、[[specdojo:exec-watch-guide]]、[[specdojo:multi-repository-guide]]、[[specdojo:needs-to-implementation-philosophy]]、[[specdojo:project-move-guide]]、[[specdojo:record-event-versioning-guide]]、[[specdojo:remote-host-development-guide]]、[[specdojo:specdojo-philosophy]]。
- track: [[specdojo:deliverables-reference]]（§2.2 の成果物カテゴリ名の参照先も含む）。

### 5.4. 共通ルールの追加案

翻訳標準への提案（本タスクでは標準・用語集を変更しない）:

- routine の key の算出と overview のリポジトリ別統合に共通して、原文にないアルゴリズムや処理順を補わない。実装を知っていても、原文側の確認事項として記録する。
- routine の「常駐」・schedule operation の統合処理・schedule design のタスク粒度のように、直訳した抽象名詞の並びを、実行主体と動作が分かる文にする。修正後に条件と例外を原文と再照合する。
- 用語警告は文字列一致だけで解消せず、同じ語の意味が一致するかを確かめる。既存標準 §7 の運用例として、when / file / model の今回の判断を使える。

### 5.5. 原文側の論点と次の確認

いずれも原文・コード例は変更していない。

| 原文の場所                              | 論点                                                                                                                              | 次のアクション                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| routine §2.1 cron 例                    | `/etc/cron.d` のユーザー欄 node の後にも `node /usr/bin/date` と `node cd` があり、実行するコマンドの形に疑義がある               | プロジェクトリポジトリの cron テンプレートと照合して日本語側で修正を判断 |
| routine §2 保存先                       | repository key を実パスと説明する一方、保存先の key としてどのように表現するかは明示しない。英訳だけにあった SHA-256 の補足は削除 | 実装と照合し、必要なら日本語側で算出方法を明記してから英訳へ反映         |
| schedule design §1.1.1、overview §5・§6 | Schedule が実行状態・途中の進み具合を持つという記述は、用語集の「計画の正本は Schedule、実行状態の正本は実行記録」と混同しやすい  | 日本語側で派生表示と正本の責務を整理                                     |
| overview §6 A 列の説明                  | runner が確定するという文と、§1.2・§5 の人が ready へ確定するという文の境界が曖昧                                                 | 実行結果の記録と成果物の人による確定を日本語側で区別                     |

### 5.6. 検証と申し送り

- 5 件の翻訳構造検査は error 0、warning 3。警告の判断は §5.3。
- 対象 5 件と本個票の Prettier・Markdown lint、および両リポジトリの `git diff --check` は通過。カタログ検証も終了コード 0。対象外の成果物の `based_on` 参照不足と、rulebook から未宣言の sample の警告が出た。設定・カタログは変更していない。
- `cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ねる。executor では重複実行しない。
- 未翻訳参照先の再照合、共通ルール案、日本語原文の論点は §5.3〜§5.5 を後続の見直し材料とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|クロス agent レビューの手順]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:routine-operation-guide|routine 運用ガイド]]
- [[specdojo:schedule-design-guide|Schedule 設計ガイド]]
- [[specdojo:schedule-operation-guide|Schedule 実行運用ガイド]]
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]
- [[specdojo:track-design-guide|トラック設計ガイド]]
