---
specdojo:
  id: prj-0001:pjr-45ap-i18n-ready-review-05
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
  registered_at: "2026-12-22T16:29:07Z"
  completed_at: "2026-12-22T20:25:56Z"
  conclusion: 第 05 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-45AP ready の英語版を別の種類の agent がレビューする（第 5 組／12）

## 1. 概要

claude が訳した第 5 組の 5 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 5 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 5 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/use-case-guide.md`
  - `cli:docs/en/specdojo/guides/waza-guide.md`
  - `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`
  - `cli:docs/en/specdojo/standards/recipe-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/rulebook-authoring-standard.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                       |
| --- | ---------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 5 件の全文を原文と照合する                     | DEV  | done | 文・表セル・図とコードの翻訳行を照合。単複を変更しない判断も記録           |
| 2   | 英語だけで全文を通読し、修正を原文と再照合する | DEV  | done | 読みやすさの修正 18 か所。参照見出しと用語も確認                           |
| 3   | 構造検査・整形・lint とレビュー結果の記録      | DEV  | done | 構造 error 0、warning 1 の判断を記録。構造テストは親 runner の検証に委ねる |

## 5. 対応結果

### 5.1. 範囲と方法

claude が訳した 5 件を codex が PJR-480W の手順に従ってレビューした。CLI の開始 HEAD は `35c45c969b0392b811eec19bd2182f4dbaa0afe1` で、ローカル `feature/v0.20.0-i18n` と一致した。runner のタスク用 worktree で作業し、ブランチは切り替えていない。

次の全文を日本語と文単位で照合し、表はセルごと、図とコードは翻訳行ごとに確認した。その後、英語だけで冒頭から末尾まで通読して直し、差分を原文と再照合した。主体・動作・強さ・条件・例外・数値・範囲、ID・コマンド・構造を確認した。行数は変更前の frontmatter・空行を含む。

| 対象（CLI の `docs/` からの相対パス）                | 日本語の行数 | 英語の行数 | 読みやすさだけの修正箇所数 |
| ---------------------------------------------------- | ------------ | ---------- | -------------------------- |
| `specdojo/guides/use-case-guide.md`                  | 520          | 522        | 4                          |
| `specdojo/guides/waza-guide.md`                      | 243          | 245        | 3                          |
| `specdojo/standards/exec-human-finalize-standard.md` | 77           | 79         | 3                          |
| `specdojo/standards/recipe-authoring-standard.md`    | 132          | 134        | 4                          |
| `specdojo/standards/rulebook-authoring-standard.md`  | 165          | 167        | 4                          |

英訳 5 件と本個票だけを編集した。日本語原文・用語集・翻訳標準・CHANGELOG・設定は変更していない。英訳の `status: draft`、翻訳元の版を維持し、一時ファイルは作成していない。

### 5.2. 意味・強さ・範囲の判断

| 文書・場所                                                 | 原文                                     | 直す前の訳                                                                 | 修正後・判断 | 種類・判断                                                                                         |
| ---------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------- |
| Use Case Guide §2.2 の todo と §2.6 の同じ起票例（2 か所） | プロジェクト定義書と LP の画面仕様の作成 | Create the project definition documents and the UI specification of the LP | 変更なし     | 日本語は単複を明示しない。§2.3 が概要・スコープ・成功基準の複数文書を列挙するため documents を維持 |

意味・強さ・範囲の誤りは見つからなかった。読みやすさの修正には、schedule が既存 todo と同じ作業を繰り返さないことの明示、クリア条件の直訳の解消、文脈指示の本文への反映を表す語の明確化、Why の引き継ぎと参照の自然な動詞への変更、必須フィールドの説明の整理がある。これらは条件・例外・要求の追加や削除を伴わない。

### 5.3. 用語・参照の確認

用語集の `englishName` と翻訳標準に照合した。構造検査の warning は Waza Guide の「完了」5 回に対して `done` が見つからないという 1 件。本文では一般的な完了動作・判断を `completion` / `completed` で表し、列挙値 `done` を指していないため変更しない。

日本語の残存はない。英語版のある参照先について、Quick Start の `Installation and starting the orchestrator`、`Managed repository and Git flow setup`、`Advanced: from an epic to a schedule`、`Creating the strategy`、`Comparing approaches and deciding (decision)`、Overview の `Roles of kata` と `What to read next by purpose`、Register の `Choosing a type`・`Status transitions and commands`・`Creating a ticket`、Schedule Design の `Division of responsibilities with the deliverable catalog`、exec Configuration の `Allowlist of what is committed` と `Agent permissions and measures against prompt injection`、exec Operation の `Choosing an execution path`、CLI Command Reference の `Checking storage paths (where)` は実際の見出しと一致した。文書内の章参照にも修正を要する不一致はない。

本文から参照する英語版がまだない文書は次のとおり。英訳が追加された時点で、その文書名・参照章名を再照合する。schema・ID・設定キー・ファイルパスは翻訳対象外として維持した。

- Use Case Guide: `specdojo:cbt-contracts-rulebook`、`specdojo:cbt-policy-rulebook`、`specdojo:ccd-mermaid-rulebook`、`specdojo:cdsd-rulebook`、`specdojo:command-reference-exec`、`specdojo:deliverables-reference`、`specdojo:dss-rulebook`、`specdojo:ifx-api-rulebook`、`specdojo:nfr-security-safety-rulebook`、`specdojo:prj-scope-rulebook`、`specdojo:prj-success-criteria-and-acceptance-criteria-rulebook`、`specdojo:sf-rulebook`、`specdojo:specdojo-config-reference`、`specdojo:sysd-index-rulebook`、`specdojo:sysd-rulebook`、`specdojo:uis-rulebook`。
- Waza Guide: `specdojo:command-reference-deliverables`、`specdojo:directory-layout-reference`、`specdojo:orchestrator-skill-guide`、`specdojo:specdojo-config-reference`。
- Human Finalize Execution Standard: `specdojo:document-metadata-standard`、`specdojo:exec-human-finalize-recipe`。リンクする finalize result テンプレート 2 件の英語版も未整備。
- Recipe Authoring Standard / Rulebook Authoring Standard: `specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`。Rulebook 側の通常リンクで参照する `specdojo:deliverables-reference` も未整備。

### 5.4. 共通ルール案・原文側の論点

翻訳標準への追加案: Recipe の `raise “whether the content is good”`、Rulebook の `in which usage situation, and for deciding what, the document is`、Human Finalize の `unreflected` のような直訳は、行為と対象が英語だけで一意に分かる動詞節にする。原文の主体・条件・必須性は修正後に再照合する。本タスクでは標準や用語集へ追加していない。単複の判断は §5.2 に記録した。

原文側に修正を要すると判断した誤り・食い違いは今回見つからなかった。両 Authoring Standard の「タイトル直下に英語名を置く」は日本語で作成する型の規則であり、翻訳標準の英訳時の重複行省略と混同せず原文どおり保持した。

### 5.5. 検証と申し送り

- 対象 5 件の `translation-structure` は error 0、warning 1。warning の判断は §5.3 に記録した。
- 英訳 5 件と本個票の整形・対象 Markdown lint は成功。日本語残存 0 件、両リポジトリの `git diff --check` も成功。
- `cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ねる。親検証と同じテストは重複実行していない。
- project のカタログ検証は終了コード 0。対象外の参照不足と未宣言 sample の warning が出た。project に `validate:history-links` script はないため適用外。
- 未翻訳参照先の英訳追加時には §5.3 の章名を再照合する。共通ルール案は §5.4 を統括レビューの材料にする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|クロス agent レビューの手順]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:use-case-guide|ユースケース別ガイド]]
- [[specdojo:waza-guide|技の全体ガイド]]
- [[specdojo:exec-human-finalize-standard|Human Finalize 実行標準]]
- [[specdojo:recipe-authoring-standard|Recipe 記述標準]]
- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
