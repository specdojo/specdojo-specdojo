---
specdojo:
  id: prj-0001:pjr-g3ad-i18n-ready-review-01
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
  registered_at: "2026-12-22T16:28:48Z"
  completed_at: "2026-12-22T20:23:24Z"
  conclusion: 第 01 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-G3AD ready の英語版を別の種類の agent がレビューする（第 1 組／12）

## 1. 概要

claude が訳した第 1 組の 4 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 1 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 4 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/branch-workflow-guide.md`
  - `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`
  - `cli:docs/en/specdojo/guides/docs-editing-guide.md`
  - `cli:docs/en/specdojo/guides/docs-structure-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                                       |
| --- | -------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 4 件を原文と文・表セル・図とコードの翻訳行ごとに照合する | DEV  | done | 意味・範囲・主体・強さを修正。数値・条件・例外・コマンドも確認             |
| 2   | 英語だけで全文通読し、修正差分を原文と再照合する         | DEV  | done | 読みやすさのみの修正は計 7 件。日本語の残存なし                            |
| 3   | 用語・章名・構造を確認し、検証と申し送りを記録する       | DEV  | done | 構造 error 0、warning 1。構造テストは親 runner の `cli:test-docs` に委ねる |

## 5. 対応結果

### 5.1. レビュー範囲

claude の第 1 組の翻訳（PJR-SJB3、commit `89765bf`）を codex がレビューした。CLI の開始 HEAD は `7690a45fd30b69a368bed090683f5c3ba6c08989` で、ローカル `feature/v0.20.0-i18n` と一致し、第 1 組の統合後であることを確認した。runner の worktree のまま作業した。

PJR-480W の手順に従い、次の全文を原文と 1 文ずつ、表はセルごと、図・コードは訳した行ごとに照合した。その後、原文を見ずに英語だけで全文通読し、修正差分を原文に戻って照合した。行数は開始時点の frontmatter・空行・コードを含む規模の目安。

| CLI の `docs/{ja,en}/specdojo/guides/` 内のファイル | 日本語行数 | 英語行数 | 確認範囲                                           |
| --------------------------------------------------- | ---------- | -------- | -------------------------------------------------- |
| `branch-workflow-guide.md`                          | 559        | 561      | 全文（第 1〜11 章）、ブランチ図、全表・操作例      |
| `civic-tech-starter-guide.md`                       | 245        | 247      | 全文（第 1〜6 章）、用語表・会話例・目印の例       |
| `docs-editing-guide.md`                             | 489        | 489      | 全文（第 1〜8 章）、設定・CI・Mermaid・D2・会話例  |
| `docs-structure-guide.md`                           | 396        | 398      | 全文（第 1〜9 章）、構成図・配置ツリー・設定分担表 |

変更した成果物は上記英語版 4 件と本個票のみ。日本語原文・用語集・翻訳標準・CHANGELOG・設定・登録簿の状態項目・result は変更していない。英語版の `status` は `draft` を維持した。

### 5.2. 意味・範囲・強さの修正

以下は修正箇所の対比であり、用語集に代わる対訳表ではない。

| 文書・場所   | 原文                                                                                               | 直す前                                                                          | 直した訳                                                                  | 種類・判断                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Branch §1    | ホスティングサービスの手順は GitHub を正式なものとして書きます                                     | GitHub is the officially supported hosting service for the steps in this guide. | The hosting-service procedures in this guide use GitHub as the reference. | 範囲: 手順の基準を、サービスの正式サポートの宣言に広げない                 |
| Branch §10.2 | プロダクト側の exec branch 上の commit と merge commit には trace key … が付き                     | Commits and merge commits on exec branches of the product side carry            | Commits on product-side exec branches and their merge commits carry       | 修飾範囲: merge commit まで exec branch 上にあると限定しない               |
| Editing §1.1 | Marketplace 公開後は、この手順を Marketplace からのインストールへ差し替え、… SpecDojo を追加します | these steps will be replaced … and SpecDojo will be added                       | replace these steps … and add SpecDojo                                    | 主体・強さ: 公開後に行う更新の手順を、主体のない将来の予告から命令形へ戻す |
| Editing §7.2 | `left:R -[登録]-> L:center`                                                                        | `left:R -[Register]-> L:center`                                                 | `left:R -[Registration]-> L:center`                                       | 意味: 関係の名前である「登録」を台帳の register と区別する                 |

Civic と Structure に意味・強さ・範囲の修正はない。数値、例外、ID、パス、コマンド、翻訳元の版を変えていない。

### 5.3. 英語通読による修正と用語判断

読みやすさだけの修正は文単位で、Branch 2 件、Civic 3 件、Editing 0 件、Structure 2 件。原文の情報や章・表・例を省かず、文法、名詞のつながり、代名詞の参照を整えた。

- `translation-structure` の用語 warning は Civic の「復元」1 件。用語集 `gl-kata` の `tm-kata-restoration` は「バックアップなどから、データやファイルを元の内容に戻すこと」を定義する。本書の実装から文書を起こす意味とは異なるため、`reconstruction` を維持した。操作名の `retrofit` も保持した。
- 「完了条件」は todo の条件として `done criteria`、型は `kata`、起票は `filing`、記帳は `recording` とする用語集・翻訳標準に照合した。一般語の「目的」「決める」等はフィールド名と同一視せず文脈で判断した。
- 日本語の文字（仮名・漢字）は 4 件とも残存 0。コード内で保持したパスや全角括弧は、訳さない構造の規則に従う。

### 5.4. 章名参照

英語版のある参照先は、実際の見出しに照合した。Civic の Quick Start の `Installation and starting the orchestrator`、Register の `Managing the work of a track with an epic and child todos`、および対象文書内の章名は一致している。章名の変更は不要。

章名を挙げる参照先のうち、現在の CLI worktree に英語版がないものは次のとおり。訳の仮の章名は維持し、英語版が追加された段階で下記の参照元を再照合する。

| 参照元                                                 | 英語版のない参照先と原文の章名                                                                                                                                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch §1・§6〜8・§10.3                                | [[specdojo:git-branching-standard\|Git ブランチ運用標準]]: 運用規模ごとの必須条件、昇格方式の適用開始、承認ゲートと PR 強制条件、project ごとの常設の作業ツリー、別リポジトリ構成のブランチ |
| Branch §4                                              | [[specdojo:exec-worktree-guide\|exec worktree運用ガイド]]: merge。[[specdojo:schedule-operation-guide\|Schedule実行運用ガイド]]: 実行記録の記帳                                             |
| Branch §1                                              | [[specdojo:command-reference-orchestrator\|CLIコマンドリファレンス（オーケストレーター）]]: guarded-push                                                                                    |
| Branch §4.1・§8・§10、Editing §1.2・§6.2、Structure §9 | [[specdojo:specdojo-config-reference\|SpecDojo設定リファレンス]]: `repos`のキー、`external_projects`のキー、ローカル設定、リポジトリをまたぐ wikilink、文書サイトへの取り込み               |
| Branch §10.2、Structure 冒頭・§1.1・§9.4               | [[specdojo:multi-repository-guide\|複数リポジトリの運用ガイド]]: result によるトレーサビリティ、現行実装の境界、複数リポジトリの統合の失敗と再開                                            |
| Civic §1・§5                                           | [[specdojo:specdojo-philosophy\|SpecDojo の考え方]]: 理解の負債とは。[[specdojo:document-metadata-standard\|ドキュメントメタ情報標準]]: 文脈の目印                                          |
| Civic §4.3                                             | [[specdojo:command-reference-register\|CLIコマンドリファレンス（register）]]: register add。[[specdojo:command-reference-exec\|CLIコマンドリファレンス（exec）]]: exec run                  |
| Structure §1・§7.1.1・§7.3                             | [[specdojo:id-and-file-naming-standard\|ID・ファイル命名標準]]: ID が一意である範囲、多言語文書のID方針（言語スコープ）、プロジェクト関係ドキュメント、`trash` ディレクトリへの移動         |
| Structure §1.2                                         | [[specdojo:command-reference-deliverables\|CLIコマンドリファレンス（成果物と計画）]]: index stale-translations                                                                              |
| Structure §5                                           | [[specdojo:specdojo-overview-guide\|全体概要ガイド]]: 成果物から実行管理への展開                                                                                                            |
| Structure §7.2・§8.1                                   | [[specdojo:directory-layout-reference\|ディレクトリレイアウトリファレンス]]: プロジェクトドキュメントの構成、プロダクトドキュメントの構成                                                   |

### 5.5. 共通ルール案と原文側の確認事項

翻訳標準への追加案: Branch §7.2 の `the author's own approve` と Civic §2 の `Leave decisions in a decision` のように、操作・行為と項目種別の名詞が重なる直訳は、行為の名詞形（`approval`）や `decision items` として役割を明示する。英語通読では「何をするか」と「どの記録へ残すか」が区別できるかを確かめる。標準・用語集は本タスクでは変更しない。

原文側の確認事項は 1 件。Editing §3.1.1 の `chat` 例では、オーケストレーターの続きの「プロジェクトの設定が見つかりました。」が字下げされていない。同節の「続き行は字下げします」と整合しない。原文の例のインデントを直すか判断し、その後英語版へ反映する。本タスクでは日英の例のインデントを保持した。

### 5.6. 検証と申し送り

対象 4 件への `translation-structure` は error 0、warning 1（§5.3 の文脈判断）。整形・対象 Markdown lint・カタログ検証の結果は executor evidence に記録する。カタログ検証には、対象外のプロダクト文書の参照不足等の warning がある。

構造テスト `cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ね、executor では重複実行しない。全件テストと `docs:build` は executor の validations に載せない。未翻訳参照先は §5.4、原文側の修正候補と共通ルール案は §5.5 を後続へ申し送る。一時ファイルは作成していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata|用語集（型の記述）]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[specdojo:civic-tech-starter-guide|シビックテック入門ガイド]]
- [[specdojo:docs-editing-guide|ドキュメント編集ガイド]]
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]
