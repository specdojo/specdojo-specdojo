---
specdojo:
  id: prj-0001:pjr-bv7b-i18n-draft-review-01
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
  registered_at: "2026-12-22T22:41:30Z"
  completed_at: "2026-12-23T06:47:31Z"
  conclusion: 第 01 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-BV7B draft の英語版を別の agent がレビューする（第 1 組／18）

## 1. 概要

opus が訳した第 1 組の 5 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

第 1 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 5 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/standards/document-metadata-standard.md`
  - `cli:docs/en/specdojo/standards/git-branching-standard.md`
  - `cli:docs/en/specdojo/standards/guide-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`
  - `cli:docs/en/specdojo/standards/job-definition-standard.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                       |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 5 件を原文と 1 文ずつ照合して直す                    | DEV  | done | 本文・表のセル・図とコードの訳した行を照合した                             |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した 42 か所すべてを原文に戻って確かめた                                 |
| 3   | 残る日本語・章の名前・訳語を確かめる                 | DEV  | done | 残る日本語は値として残すものだけ。章の名前は英語版の見出しと一致した       |
| 4   | 対比の表・決まりの案・原文の側の一覧を書く           | DEV  | done | 対応結果に記載した                                                         |
| 5   | 整形・lint・構造の検査                               | DEV  | open | 整形は実施した。lint と構造の検査は sandbox で起動できず、親の検証に任せる |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 1 組の 5 件を fable がレビューした。原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごと）照合し、続けて英語だけで通読し、直した箇所を原文に戻って確かめた。見出し・リンクの ID とパス・コードブロック・表の行数と列数・`translated_from` は変えていない。日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・設定も変えていない。一時ファイルは作っていない。

| 対象（`cli:docs/en/specdojo/standards/`） | 日本語の行数 | 英語の行数 | 意味・強さ・範囲・訳語の直し | 読みやすさだけの直し |
| ----------------------------------------- | ------------ | ---------- | ---------------------------- | -------------------- |
| `document-metadata-standard.md`           | 412          | 414        | 1                            | 5                    |
| `git-branching-standard.md`               | 316          | 318        | 5                            | 9                    |
| `guide-authoring-standard.md`             | 113          | 115        | 0                            | 3                    |
| `id-and-file-naming-standard.md`          | 698          | 700        | 1                            | 8                    |
| `job-definition-standard.md`              | 198          | 200        | 3                            | 7                    |

数値・条件・例外・コマンド・ID・設定キーの食い違いと、文・表の行・例の抜けは 5 件とも見つからなかった。

### 5.2. Document Metadata Standard の対比

| 原文（場所・抜粋）                                                             | 直す前の訳                                      | 直した訳                                             | 種類                                                                             |
| ------------------------------------------------------------------------------ | ----------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| 共通原則: 正本 YAML の構造・メタ情報は対応する schema と YAML 検証を正本とする | the structure and metadata of the original YAML | the structure and metadata of the authoritative YAML | 訳語: 「正本」は用語集の authoritative source。「元 YAML」の original と区別する |

### 5.3. Git Branching Standard の対比

| 原文（場所・抜粋）                                                             | 直す前の訳                                                           | 直した訳                                                                             | 種類                                                                    |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| ブランチの種類と命名: 複数人運用で記帳を共有するための専用ブランチ             | for sharing what is recorded in the register and other records       | for sharing records                                                                  | 足しすぎ: 原文に無い「登録簿とそのほかの記録」を補っていた              |
| developへ入る3層の変更経路: sync ブランチは、人の承認なしで…自動で取り込みます | Merge the sync branches automatically into …                         | The sync branches are merged automatically into …                                    | 主体: 仕組みの動作を、読み手への指示（命令形）にしていた                |
| 承認ゲートと PR 強制条件: 人による強制ゲート（PR 承認）                        | the gate that people are forced to pass (PR approval)                | the enforced gate of approval by a person (PR approval)                              | 意味: 人が通らされるゲートではなく、人が承認する強制のゲート            |
| 承認ゲートと PR 強制条件の表: 不可逆・高リスク・framework schema 破壊的変更    | Irreversible, high-risk, or breaking changes to the framework schema | Irreversible changes, high-risk changes, or breaking changes to the framework schema | 範囲: 前の二つまで schema の変更に限る読みを防ぐ（PJR-480W と同じ誤り） |
| 運用・見直しルール: ベースブランチの明示を自動実行設定へ昇格させます           | elevate the explicit specification of the base branch                | promote the explicit specification of the base branch                                | 訳語: 「昇格」は用語集の promotion                                      |

### 5.4. Guide Authoring Standard の対比

意味・強さ・範囲の誤りは無かった。読みやすさだけの直しは 3 件（文体の役割の文の主語、backquotes を backticks へ、曖昧語の例の引用符）。

### 5.5. Document ID and File Naming Standard の対比

| 原文（場所・抜粋）                                                           | 直す前の訳                       | 直した訳                       | 種類                                                                       |
| ---------------------------------------------------------------------------- | -------------------------------- | ------------------------------ | -------------------------------------------------------------------------- |
| ID が一意である範囲: `specdojo.config.json リファレンス` の「`repos`のキー」 | SpecDojo Configuration Reference | specdojo.config.json Reference | 表示名: 原文の表示名と違う名前にしていた。ほかの英語版の同じ参照とそろえた |

### 5.6. Job Definition Standard の対比

| 原文（場所・抜粋）                                                                               | 直す前の訳                                                | 直した訳                                                             | 種類                                                                               |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 基本方針: 最上位の `frontier` は、`task.agent` で指名するか…明示した場合だけ候補にする           | only when you designate it with `task.agent`              | only when you designate the agent with `task.agent`                  | 対象: 指名するのは level ではなく agent                                            |
| command mode の規約: 初回の Run を保存する前に precondition を実行する                           | before saving the first Run                               | before saving the Run for the first time                             | 意味: 複数ある Run の 1 本目ではなく、その Run の最初の保存                        |
| inputs と冪等性: integer の範囲は `minimum` / `maximum` で制限する。既定値にも同じ制約を適用する | The range of an integer is limited with … also apply to … | Limit the range of an integer with … Apply the same constraints to … | 強さ: 規則の文を平叙文にしていた。翻訳標準の「強さと言い回し」に合わせ命令形にした |

### 5.7. 日本語の残り・章の名前・訳語

- 日本語が残るのは `id-and-file-naming-standard.md` だけで、どれも値として残すものである。日本語ファイル名の例（`プロジェクト概要.md` など 6 か所）と、予約語・英語用語と日本語名称の対応を示す表の日本語名称（9 か所）と、その前の文の日本語の用語（5 語）で、すべて英語の語と並べてある。
- 文書の中で名前を挙げている章は、同じ文書の見出しと、英語版のある参照先（`rulebook-authoring-standard`・`recipe-authoring-standard`・`docs-structure-guide`・`specdojo-overview-guide`・`register-operation-guide`・`pjr-rulebook`）の見出しに一致した。
- 英語版がまだ無く、章の名前を照合できなかった参照先は次のとおり。英訳を足す時に照合し直す。
  - `reference-authoring-standard`・`standard-authoring-standard`・`philosophy-authoring-standard` の `Frontmatter conventions`
  - `specdojo-config-reference` の “Local settings”・“Keys of `repos`”・`sync`
  - `command-reference-deliverables` の `index stale-translations`、`command-reference-grade` の `grade`、`command-reference-exec` の `job`
- 訳語は用語集の `englishName` と翻訳標準に合っている。「継続品質評価」の continuous quality assessment と「対応結果」の response results は、ほかの英語版と同じ訳なので変えていない。

### 5.8. 直さなかった判断

- `guide-authoring-standard.md` の「です・ます」体の訳にある polite Japanese の説明は、英語の読み手が文体の区別を取れるように残した。
- `git-branching-standard.md` の commit メッセージの例は、翻訳標準の「コードブロックは日本語を含む行だけを訳す」に従った訳のままにした。
- バッククォートの中の日本語のプレースホルダ名（`<日本語の要約>`・`<種類>s`・`<題材>`・`<旧id>` など）は、英語に訳されたままにした。決まりの案の 2 件目に挙げる。

### 5.9. 翻訳標準に足す決まりの案

翻訳標準も用語集も変えていない。2 件以上の文書にあった同じ種類の誤りから、次を案とする。

1. 並んだ修飾語が一つの名詞にかかる句（「不可逆・高リスク・framework schema 破壊的変更」）は、名詞を修飾語ごとに繰り返して訳す。最後の修飾句だけにある限定（to the framework schema）が前の語にもかかる読みを防ぐ。`git-branching-standard` と、PJR-480W の `register-operation-guide` にあった。
2. バッククォートの中の山括弧のプレースホルダ名が日本語のときの扱いを、「訳さないもの」に明記する。今の決まりは「バッククォートの中の値は日本語でもそのまま残す」だが、`git-branching-standard`（`<日本語の要約>`）と `id-and-file-naming-standard`（`<種類>s`・`<拡張子>`・`<題材>`・`<参照値>`・`<旧id>`・`<系列名>-<対象名>.md`）は名前を訳している。プレースホルダ名は値ではなく説明なので、訳すと決めるのがよい。
3. 主語の無い「〜します」「〜する」の文は、動作の主体が仕組み（CLI・runner・hook）か読み手かを前後から決めて訳し分ける。仕組みの動作は平叙文、読み手への規則は命令形にする。`git-branching-standard` は仕組みの動作を命令形に、`job-definition-standard` は規則を平叙文にしていた。

### 5.10. 原文の側の誤り・食い違い（直していない）

- `git-branching-standard`「ブランチの種類と命名」は `<kind>` を `register`・`exec-events`・`routine` の 3 つとするが、「分岐・統合の規範」の図と「developへ入る3層の変更経路」の表には `routine-reports` もある。
- `git-branching-standard`「commit メッセージ規約」は要約を日本語で書くと定める。英語で書くプロジェクトの扱いが無く、英語版では例を英語に訳したため、規則と例が食い違って見える。
- `guide-authoring-standard` は対象を `docs/ja/specdojo/guides/` とし、タイトル直下の英語名の行と「です・ます」体を求める。翻訳標準は英語版で英語名の行を省くので、英語版の guide に当てはめられない規則が残る。
- `document-metadata-standard`「文脈の目印」の `draft`・`fully-guided`・`finalize` は approach の名前だが、その説明が無く、`status` の `draft` と読み違えやすい。
- `document-metadata-standard`「共通原則」の `requirement` の行は「受入基準」と書き、用語集の「受入条件」と違う。
- `id-and-file-naming-standard`「プロジェクト関係ドキュメント」の English の列は `Requirements Traceability (Requirements to Specs)` と `Deliverables Catalog` で、用語集の need（要求）・deliverable catalog（成果物カタログ）と違う。訳さない列なので原文のままにした。

### 5.11. 検証と申し送り

- 整形: 5 件に `npx prettier --write` を流した（表の幅の変更が 2 件、残り 3 件は変更なし）。
- Markdown lint と構造の検査（`specdojo-docs-lint` の `markdownlint`・`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は、sandbox で起動に承認が要り実行できなかった。親の検証の `cli:lint-md-changed` と `cli:test-docs` に任せる。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-1965-i18n-draft-translate-01|第 1 組の英訳]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:guide-authoring-standard|Guide 記述標準]]
- [[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]
- [[specdojo:job-definition-standard|Job 定義標準]]
