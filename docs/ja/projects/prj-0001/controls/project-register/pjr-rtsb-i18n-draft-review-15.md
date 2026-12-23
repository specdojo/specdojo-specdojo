---
specdojo:
  id: prj-0001:pjr-rtsb-i18n-draft-review-15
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
  registered_at: "2026-12-22T22:42:42Z"
  completed_at: "2026-12-23T06:56:06Z"
  conclusion: 第 15 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-RTSB draft の英語版を別の agent がレビューする（第 15 組／18）

## 1. 概要

opus が訳した第 15 組の 3 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 15 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 3 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/references/command-reference-orchestrator.md`
  - `cli:docs/en/specdojo/references/command-reference-register.md`
  - `cli:docs/en/specdojo/references/command-reference-setup.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                               |
| --- | ---------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------- |
| 1   | 3 件を原文と 1 文ずつ（表はセルごと、コードは行ごと）照合  | DEV  | done | 意味・範囲の誤り 4 件を直した                                                      |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す       | DEV  | done | 読みやすさの直しは 12 件                                                           |
| 3   | 日本語の残り・章の名前・訳語（用語集・翻訳標準）を確かめる | DEV  | done | 直す箇所はなかった                                                                 |
| 4   | 決まりの案と原文の側の食い違いを書く                       | DEV  | done | 「決まりの案」「原文の側の食い違い」に記載                                         |
| 5   | 整形と、構造の検査・lint                                   | DEV  | done | Prettier は 3 件に実行済み。構造の検査と lint は親の検証に任せた（申し送りに記載） |

## 5. 対応結果

### 5.1. 実施範囲

完了条件の 3 件すべてについて、日本語の原文と英語版の全文を 1 文ずつ（表はセルごと、コードブロックは訳した行ごとに）照合し、続けて英語だけで通読した。直した箇所は原文と照合し直した。3 件とも変更した。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、保護された設定、範囲の外の文書は変えていない。一時ファイルは作っていない。

以下のファイル名は `cli:docs/en/specdojo/references/` からの相対パスである。

### 5.2. 意味・強さ・範囲の誤り

| 文書                                | 原文（場所・抜粋）                                                                                           | 直す前                                                                                                              | 直した訳                                                                                                                    | 種類                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `command-reference-orchestrator.md` | orchestrator attach 次の 1 行を 1 回入れ、その後にたまった変化を 1 回の通知で知らせます                      | the following line is injected once, and the changes accumulated after that are then conveyed in one notification   | the following line is injected once, and after that, the accumulated changes are conveyed in one notification               | 範囲（たまるのは上限の間の変化）         |
| `command-reference-orchestrator.md` | coordinator plan 1 日分の実行計画を統括の project の decision として起票し                                   | files the plan for one day as a decision                                                                            | files the execution plan for one day as a decision                                                                          | 抜け（実行計画の「実行」）               |
| `command-reference-register.md`     | register triage `origin_repository` のある起票は、受け手と同じ ID の project からでも起票元として残ります    | A filing with `origin_repository` is kept as coming from elsewhere even when it is from a project with the same ID  | For a filing with `origin_repository`, the origin is left even when the filing is from a project with the same ID           | 動作（残すのは起票元の記録）             |
| `command-reference-register.md`     | register branch-guard 変更は、merge で取り込んだ親が専用ブランチから受け取った内容と一致する場合だけ許します | A change is allowed only when a parent brought in by a merge matches the content received from the dedicated branch | A change is allowed only when it matches the content that a parent brought in by a merge received from the dedicated branch | 主体（一致を見るのは変更で、親ではない） |

1 行目は、原文が二通りに読める。`cli:src/orchestrator/attach.ts` は、上限の間の通知を理由 `limit` で待たせ、上限が解けた後に届ける。この動きに合わせて直した。

### 5.3. 読みやすさだけの直しの件数

| 文書                                | 件数 |
| ----------------------------------- | ---- |
| `command-reference-orchestrator.md` | 8    |
| `command-reference-register.md`     | 1    |
| `command-reference-setup.md`        | 3    |

### 5.4. 確かめた結果

- 日本語の残り: 3 件とも、日本語はバッククォートの中の値（個票の章の名前、表の列の名前、題の既定値）だけで、翻訳標準の「訳さないもの」のとおり英語の説明が添えてある。
- 章の名前: 3 件が名前を挙げる章を、英語版のある参照先の見出しと照合し、すべて一致した。照合した参照先は、`coordinator-orchestrator-guide.md`、`exec-watch-guide.md`、`exec-config-guide.md`、`register-operation-guide.md`、`specdojo-config-reference.md`、`git-branching-standard.md`、`kata-guide.md`、`remote-host-development-guide.md` と、3 件それぞれの中の章である。
- wikilink の表示名: 参照先の英語版の H1 と照合し、食い違いはなかった。`command-reference.md` が 3 件を指す表示名も、3 件の H1 と一致する。
- 訳語: 受信箱（register inbox）、記帳（recording）、起票（filing）、個票（register ticket）、夜間実行（overnight run）、予約の列（exec queue）、手本（authoring source）、レビュー観点（viewpoint）、難易度別の振り分け（difficulty routing）、人の名簿（human member roster）、agent の名簿（agent member registry）は用語集のとおりだった。
- 個票の章と表の英語の名前: コードブロックと本文で訳してある `Done criteria`・`Work items`・`Results`・`Inputs`・`Decision`・`In progress`・`Awaiting decisions` は、CLI が受け付ける英語の名前（`cli:src` の章の名前の対応）と一致する。
- 規則の強さ: 必須・禁止・推奨・任意の訳し分けに誤りはなかった。

### 5.5. 決まりの案

翻訳標準と用語集は変えていない。

- 翻訳標準の「基本方針」に、「修飾句の係り先が二通りに読める文は、実装か関連文書で係り先を確かめてから訳し、原文の側の曖昧さを一覧に書く」を足す。`command-reference-orchestrator.md`（その後にたまった変化）と `command-reference-register.md`（merge で取り込んだ親が…内容と一致する）で、係り先の取り違えがあった。
- 用語集（設定）の「人の名簿」「agent の名簿」に、限定のない「名簿」の訳し方の注記を足す。`command-reference-orchestrator.md` と `command-reference-setup.md` は、agent だけを指す「名簿」（`orchestrator inbox-triage` の `--by`、`init` の `--exec`）を `roster` と訳しており、原文が「agent の名簿」と書く箇所の `agent member registry` と割れている。今回は原文が「名簿」とだけ書くため直していない。

### 5.6. 原文の側の食い違い

直さずに一覧にする。ファイル名は `cli:docs/ja/specdojo/references/` からの相対パスである。

- `command-reference-setup.md` の「移行のお知らせ（notice）」は、本書の「入れる前の移行の確かめ」を参照するが、その見出しは本書にも `cli:docs/ja/specdojo/` のほかの文書にもない。英語版は “Checking migrations before installing” と訳してある。
- `command-reference-setup.md` の見出し「意図して残す差分」（H4）に番号がない。
- `command-reference-setup.md` の `devcontainer scaffold` は、`--security-opt=systempaths=unconfined` を「保護範囲をさらに広げるため使用しません」と書く。広がるのは保護の外へ出す範囲で、字面は逆に読める。英語版は「保護されているものをさらに開く」と訳してある。
- `command-reference-register.md` の冒頭は「`exec` の章を参照」と書くが、`exec` の章は分割の後 `command-reference-exec.md` にあり、本書にはない。
- `command-reference-register.md` の `register update` は「記帳の前に次を確かめ、どれかに当たれば…拒否します」と書くが、続く箇条書きは満たすべき条件である。英語版は「どれかが成り立たなければ」と訳してある。
- `command-reference-register.md` の `register changes` は、`specdojo:coordinator-orchestrator-guide` の表示名を「統括オーケストレーターのガイド」と書く。ほかの箇所と `command-reference-orchestrator.md` は「統括オーケストレーター設計ガイド」と書く。
- `command-reference-register.md` の「専用ブランチの操作」は、登録簿運用ガイドの章を「専用ブランチへの同期」と書くが、参照先の見出しは「専用ブランチへの同期（v0.10.0）」である。英語版は参照先の見出しに合わせてある。
- `command-reference-orchestrator.md` と `command-reference-register.md` は、`specdojo:specdojo-config-reference` の表示名を「設定リファレンス」と「SpecDojo設定リファレンス」の 2 通りに書く。
- `command-reference-orchestrator.md` の `orchestrator attach` の「その後にたまった変化を 1 回の通知で知らせます」は、「その後に」が「たまった」と「知らせます」のどちらにも係って読める。
- `command-reference-orchestrator.md` の `orchestrator watch-scan` の「routine から起動したときは終了コード 75 を返し」は、直前の文（見張りを止めているときと、`--if-busy skip` でロックを持たれているとき）のどちらの場合に 75 を返すのかが読み取れない。英語版は原文のとおりに訳してある。

### 5.7. 申し送り

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は、親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。executor は 3 件に Prettier だけを実行し、変更なしだった。直しは本文の文だけで、見出し・リンク・コードブロック・表の行と列は変えていない。
- `specdojo-docs-lint translation-structure` は executor に許可されていないため流していない。用語の警告の一覧は orchestrator が流して見る。
- 「決まりの案」の「名簿」は、用語集に注記を足した後に、3 件と `command-reference-exec.md` を合わせて直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|英語版のクロス agent レビュー（手順案）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
