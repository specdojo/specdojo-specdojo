---
specdojo:
  id: prj-0001:pjr-9ed9-audit-english-docs-and-output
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
  registered_at: "2026-12-25T15:29:41Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T19:03:50Z"
  conclusion: 英語の公開文書と英語の設定での表示を監査した。意味が逆の訳や強さの違いは見つからず、直す候補は 15 件。重さ「中」は E1・E2・J2・S1 など
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: audit
---

# PJR-9ED9 英語の公開文書と、英語の設定での表示を監査する

## 1. 概要

正本と意味が違う訳と、英語の設定で日本語が出る所を挙げる。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 対象: `docs/en` の README・Quick Start・ガイド・コマンドリファレンスと、英語の設定で動かしたときの CLI の表示・ひな形。
- 日本語の正本と意味が違う訳、訳の抜け、コマンド・設定のキー・画面の文の食い違い、用語集と違う訳、英語の読者が読んで分からない文を挙げてある。
- 英語の設定で日本語が出る所は、コードと資料の記録で確かめてある。試せない所は手順を書く。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えない。書くのは本書の対応結果だけとする。
- 見つけたものは、場所（ファイルと行、または章）・起きること・再現の手順・重さ・直し方の案を表にする。実際に確かめたものと、読んで推測したものを分ける。
- 開いている登録簿の項目・本文に明示した未決と重なるものは、重なると書く。言い回しの好みは挙げない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                         |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 日英の文書・文の表・雛形を突き合わせ、直し方は案として対応結果に書いた       |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 完了条件が「調べるだけ」のため、直しは行わない。直し方の案を対応結果に書いた |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 確かめたもの・推測したもの・重なり・確かめられなかった範囲に分けて書いた     |

## 5. 対応結果

英語の公開文書に、正本と意味が逆になる訳や、必須・禁止の強さの違いは見つからなかった。直す価値が高いのは、英語の文書を機械が読む所の 2 件（E1・E2）、移行のお知らせが日本語で出ること（J2）、executor などの定義に言語の指示が無いこと（S1）である。

CLI の画面へ出る日本語のリテラルは見つからなかった。英語の設定で日本語が出るのは、agent の定義・skill、移行のお知らせの本文、手で写す例である。前の 2 つは設定リファレンスに仕様として書いてあるが、README と Quick Start では知らせていない。

直しは行っていない。変えたのは本書だけである。

パスは、断りがなければプロダクトリポジトリ `cli` のルートからの相対で書く。重さは、中（利用者が誤った結果を得る、または手順を読めない）と低（迷うが、自力で進める）で分けた。高に当たるものは無い。

### 5.1. 確かめたもの

現在のコード・文書・資料の記録を照らして確かめた。E1・E2・J2 は、コードと雛形を読んで起きる条件を確かめたもので、コマンドを流した再現は未実施である。

| No  | 場所                                                                                                                                                                                                                                                                                                                             | 起きること                                                                                                                                                                                                                                                                                                                                         | 再現・確かめ方                                                               | 重さ | 直し方の案                                                                                                                                                                                   |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E1  | `src/test-docs/requirements.ts` の `SUMMARY_HEADER`・`NOT_SUMMARY_HEADER`・`readRequirementItems`                                                                                                                                                                                                                                | 要求の要約に使う列を、日本語の語（条件・内容・名称など）だけで見分ける。英語の表では、ID の次から見て「ID の並びでない最初のセル」が要約になる。英語の雛形と見本の受入条件の表（`ID`・`Corresponding business value`・`Type`・`Condition`）では、`Condition` でなく `Type` の値（例: `User viewpoint`）が要約になり、要求を見分けられない          | 「再現の手順」の 1                                                           | 中   | 英語の語（`condition`・`content`・`name`・`summary`、除外は `criterion`・`basis` など）を加える。同じ機能の `src/test-docs/config.ts` は、`ENGLISH_DECISION_COLUMN` で英語の語をすでに持つ   |
| E2  | `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `operations_headings` と、`src/grade/size-metrics.ts` の `measureOperationsCharacters`                                                                                                                                                                                  | 運用・検証の章を見分ける語が日本語だけで、英語の観点表に対応する値が無い。英語の見出しの文書では `operations_ratio` が常に 0 になり、この指標の指摘が出ない。`docs/en/specdojo/references/command-reference-grade.md` は日本語の rulebook の読み方を書くが、英語の文書で効かないことは書いていない                                                 | 「再現の手順」の 2                                                           | 中   | 英語の語（`verification`・`acceptance`・`approval` など）を加え、`DOCUMENT_OPERATIONS_RE` と `REQUIREMENTS_TABLE` も英語に対応させる。すぐに直さない場合は、英語では測らないことを文書に書く |
| D1  | `docs/en/specdojo/guides/` の 6 ファイル（「存在しない題を指す参照の一覧」）                                                                                                                                                                                                                                                     | 章の題で示す参照 11 か所が、リンク先に無い題を指す。検索しても見つからない。日本語版の同じ検査では食い違いは 0 件                                                                                                                                                                                                                                  | 一覧の題を、リンク先の見出しと照らす                                         | 低   | 参照を実際の見出しにそろえる。引用した章の題と見出しを照らす検査を、訳の検査に加える                                                                                                         |
| D2  | `docs/en/specdojo/guides/quick-start-guide.md` 845 行                                                                                                                                                                                                                                                                            | 止まったときの画面の文を `some deliverables have no main owner role that can be determined` と引用するが、実際の英語の画面は `cannot determine the owner role of these deliverables: …`（`src/schedule/messages/en.ts` 83 行）。日本語版の引用は画面と合う                                                                                         | 両方の文を並べて読む                                                         | 低   | 引用を実際の画面の文に直す                                                                                                                                                                   |
| D3  | `docs/en/specdojo/guides/quick-start-guide.md`・`waza-guide.md`、`docs/en/specdojo/references/` の 3 ファイル、`docs/en/specdojo/standards/id-and-file-naming-standard.md`、`docs/en/specdojo/templates/dct-*`、`src/` の schedule・grade・`init`・catalog の `messages/en.ts`、`src/commands/init.ts`、`src/catalog/catalog.ts` | 成果物カタログを `deliverables catalog` と書く。用語集の `englishName` は `deliverable catalog` で、dashboard とほかの多くの文書は用語集どおり。文書と画面の中で割れる                                                                                                                                                                             | `grep -rni 'deliverables catalog' docs/en src`                               | 低   | `deliverable catalog` にそろえる                                                                                                                                                             |
| D4  | `docs/en/specdojo/guides/quick-start-guide.md` 354・373・379・468・554・729 行と 57 行                                                                                                                                                                                                                                           | 登録項目個票を `item file` と呼ぶ。用語集は `register ticket` で、CLI の表の列とほかの文書は `ticket`。57 行の `separate-repository layout` も、用語集は `separate-repository setup`                                                                                                                                                               | `docs/ja/product/010-business-specs/060-glossary/` の `englishName` と照らす | 低   | `register ticket`（2 回目からは `ticket`）と `separate-repository setup` にする                                                                                                              |
| D5  | `src/register/messages/en.ts` の `column.status`・`epic.summary` と、`docs/en/specdojo/templates/pjr-index-template.md` 32 行                                                                                                                                                                                                    | 登録項目の処理状態の列が、登録簿の一覧と課題ログでは `Status`、派生項目・先行後続・epic のビューでは `State` になる。日本語ではどれも「ステータス」                                                                                                                                                                                                | 一覧と派生項目のビューの列を比べる                                           | 低   | ビューの列を `Status` にする。個票の作業内容の表の `State` は別の値なので変えない                                                                                                            |
| D6  | `src/schedule/messages/en.ts` 93 行                                                                                                                                                                                                                                                                                              | 「判定を見直す」を `Review the decision.` と訳す。翻訳標準は、「見直す」に `revise` か `revisit` を使い、`review` をレビューに限る                                                                                                                                                                                                                 | `docs/en/specdojo/standards/translation-standard.md` 87 行と照らす           | 低   | `Revisit the decision.` にする                                                                                                                                                               |
| D7  | `docs/en/specdojo/references/command-reference-grade.md` 226・404 行と 262 行                                                                                                                                                                                                                                                    | 226・404 行は指摘を日本語の正本で書くとし、262 行は `output_locale` の言語で書くとする。英語の設定の読者には食い違って読める。日本語版（224・402 行と 260 行）も同じ                                                                                                                                                                               | 3 か所を並べて読む                                                           | 低   | 日本語版から直し、日本語で書くのは日本語の設定のときだと条件を書く                                                                                                                           |
| D8  | `docs/en/specdojo/guides/docs-structure-guide.md` 227・259 行、`register-operation-guide.md` 205 行、`docs/en/specdojo/references/command-reference-deliverables.md` 243 行、`specdojo-config-reference.md` 217 行                                                                                                               | 英語版の無い文書（`timeline-design-guide`・`release-v0-3-0-migration-guide`）へリンクするが、日本語だけだと書いていない。前者の表示名も 2 通りある                                                                                                                                                                                                 | `docs/en/specdojo/guides/` に 2 ファイルが無いことを見る                     | 低   | 表示名に `(Japanese only)` を添えるか、リンクを外す。表示名は 1 つにそろえる                                                                                                                 |
| J1  | `templates/` の provider 別のディレクトリと `agent-skills/`、`src/shared/provider-scaffold.ts`                                                                                                                                                                                                                                   | 英語の設定の `init` でも、agent の定義（`description` を含む）と skill が日本語のまま入る。`trial-en.log` の 84〜99 行で書き出しを確かめた。設定リファレンスに `The instructions to agents and skills stay in Japanese` とある、明示した仕様である。`quick-start-guide.md` 93 行は、CLI が書く文が答えた言語になると書くだけで、この例外に触れない | 「再現の手順」の 3                                                           | 低   | 入口の文書に「agent への指示は日本語。会話と記録は設定の言語」と 1 文を足す。英語版の雛形を作るかは別に決める                                                                                |
| J2  | `templates/notices/*.yaml`（4 件）                                                                                                                                                                                                                                                                                               | 移行のお知らせの題・手順・todo の題と完了条件が日本語で、英語の設定の `notice list` に出て、`notice apply` で英語の個票に入る。設定リファレンスに明示した仕様だが、英語の利用者は手順を読めない。`CHANGELOG.md` の移行の注意も日本語だけで、代わりにならない                                                                                       | 「再現の手順」の 4                                                           | 中   | お知らせに英語の文を持たせ、`output_locale` で選ぶ                                                                                                                                           |
| J3  | `templates/coordinator/`（README・運用メモの雛形・skill）、`templates/routines/rtn-orchestrator-inbox-triage.yaml`                                                                                                                                                                                                               | 手で写して使う例が日本語だけである                                                                                                                                                                                                                                                                                                                 | ファイルを読む                                                               | 低   | 英語版を用意するか、使う文書に日本語だけと書く                                                                                                                                               |

### 5.2. 存在しない題を指す参照の一覧

D1 の内訳である。ファイルは `docs/en/specdojo/guides/` の下にある。

| 参照元                                                                                              | 書いてある題                                                      | 実際の見出しと、その文書                                                                   |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `exec-config-guide.md` 602 行、`routine-operation-guide.md` 203 行                                  | `Applying remedies to stopped executions`                         | `Applying remedies to stopped runs`（`exec-watch-guide.md`）                               |
| `exec-config-guide.md` 646 行                                                                       | `Proposed diagnosis of stops that need a decision`                | `Diagnosis proposals for stops that need a decision`（`exec-watch-guide.md`）              |
| `routine-operation-guide.md` 203 行                                                                 | `Proposed diagnoses of stops that need a decision`                | 同上                                                                                       |
| `routine-operation-guide.md` 203 行                                                                 | `Watching for stopped executions`                                 | `Watching for stopped runs`（`exec-watch-guide.md`）                                       |
| `routine-operation-guide.md` 203 行                                                                 | `Coexisting with an orchestrator left running`                    | `Coexisting with an orchestrator that stays running`（`exec-watch-guide.md`）              |
| `docs-structure-guide.md` 386 行、`exec-worktree-guide.md` 117 行、`exec-operation-guide.md` 752 行 | `Failure and resumption of integrating multiple repositories`     | `Failure and resumption of multi-repository integration`（`multi-repository-guide.md`）    |
| `exec-worktree-guide.md` 117 行                                                                     | `Worktrees of multiple repositories and the order of integration` | `Worktrees and integration order for multiple repositories`（`multi-repository-guide.md`） |
| `branch-workflow-guide.md` 519 行                                                                   | `Traceability through results`                                    | `Traceability through the result`（`multi-repository-guide.md`）                           |

### 5.3. 読んで推測したもの

どれも再現は未実施である。

| No  | 場所                                                                                                 | 起きうること                                                                                                                                                                                                                                                                                                                                                       | 確かめ方                                                        | 重さ | 直し方の案                                                     |
| --- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ---- | -------------------------------------------------------------- |
| S1  | `templates/claude/agents/` の executor・reporter・review-executor と、codex・opencode の対応する定義 | 本文が日本語で、使う言語の指示が無い。オーケストレーターの本文には「言語の決め方」がある。英語の設定では plan は英語だが、報告や result の文が日本語になりうる                                                                                                                                                                                                     | 「再現の手順」の 5                                              | 中   | 各定義に「文は `output_locale` の言語で書く」と 1 文を足す     |
| S2  | `templates/agent-skills/` の `specdojo-onboarding` と `specdojo-joining`、オーケストレーターの定義   | 参照先が `docs/ja/…` に固定され、英語の利用者にも日本語の文書を案内しうる。英語版は同じ相対パスで `docs/en/…` にある                                                                                                                                                                                                                                               | 英語の設定で参加の案内を頼み、示されたパスを見る                | 低   | 会話の言語に合わせて `docs/en/…` を示すと書く                  |
| S3  | `src/grade/size-metrics.ts` の `resolveDeclaredSamplePath`                                           | 見本の版は `kata_locale` で決まり、文書の言語は見ない。`kata_locale` が `ja` のまま英語で書いた成果物は、日本語の見本と文字数を比べられ、大きすぎると指摘されうる。指摘の境目は 1.5 倍と 2.5 倍で、同じ見本の英語版は日本語版の約 2.4〜2.8 倍ある（空白を除くファイル全体で、`prj-overview-sample` は 4,814 字と 13,455 字、`sld-sample` は 8,927 字と 21,487 字） | `kata_locale: ja` で英語の成果物を採点し、`sample_ratio` を見る | 低   | 文書と見本の言語が違うときは比を求めない                       |
| S4  | `docs/en/specdojo/references/specdojo-config-reference.md` 84 行と、日本語版の同じ文                 | `Other text is still output in Japanese` とあるが、一覧に無い画面は英語に固定されたものが多い。英語の読者は、残りが日本語で出ると受け取りうる                                                                                                                                                                                                                      | 一覧に無いコマンドを `en` と `ja` で流して比べる                | 低   | 日本語版から、「一覧に無いものは設定で変わらない」のように直す |

### 5.4. 再現の手順

どれも未実施である。空のリポジトリに 0.21.0 を入れ、`npx specdojo init --yes --kata-locale en` で始める（`output_locale` も `en` になる）。

1. E1: 英語の見本 `kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample` の受入条件の表を持つ文書を、`kind: cbt-report` の設定の `requirements` に指定し、`test-docs generate` を流す。今のコードで見込む結果は、`AC-01` の要約が `User viewpoint` になること。直した後は `Condition` の列の文になる。
2. E2: `Verification and approval` という章が全体の 3 割を超え、500 字以上ある英語の成果物を採点する。見込む結果は、`size_metrics` の `operations_ratio` が 0 で、指摘が出ないこと。見出しを「検証と承認」に変えると値が出て、指摘が付く。
3. J1: `init` に `--provider claude` を付け、`.claude/agents/` と `.claude/skills/` の本文を見る。見込む結果は、日本語の本文であること。
4. J2: お知らせの条件に当たる古い設定（例: `.specdojo/exec-agent.yaml`）を置き、`npx specdojo notice list --all` と `npx specdojo notice apply --project <project-id> --dry-run` を流す。見込む結果は、題が日本語で出ること。
5. S1: `init --provider claude --exec` の後で、小さな todo を英語で起票し、`exec run --register` を流して `result.md` の文の言語を見る。結果は agent により変わりうるため、数回流す。

### 5.5. 範囲と確かめ方

- ガイドとコマンドリファレンス: 行がそろう文書（日英それぞれ約 17,000 行）を行ごとに組にした。否定、必須・禁止、推奨、任意、限定、以上・未満、既定の語が片方だけにある行を機械で拾い、読んだ。意味の違いは見つからなかった。URL、文書 ID のリンク、`--` で始まるオプションの数も一致した。
- 行がそろわない文書: `kata-guide.md` と `command-reference-setup.md` は、行数の差が大きい章を読み比べた。差は段落の中の改行で、訳の抜けは見つからなかった。`docs-editing-guide.md` は見出しの数、`multi-repository-guide.md` は見出しの構成が一致することまでを確かめた。
- README と Quick Start: 全文を読み比べた。
- CLI の文の表: 実行・共通・登録簿・`init`・coordinator・review を日英で照らした。
- 日本語のリテラル: `src/` で日本語の文の表の外に残るものは、読み取り用の語、対訳の表、日本語への翻訳を頼む指示（`src/grade/command-apply.ts`）だった。`trial-en.log` にも、記録の題の 1 行を除いて日本語は無い。
- 英語版の無い型: `trial-en.log` で `ja (fallback)` になる rulebook 21 件は、すべて `status: deprecated` だった。不具合に数えない。

### 5.6. 確かめられなかった範囲

- コマンドを流した再現と、文書サイトの実際の表示（D8 のリンクの行き先を含む）。
- 型（rulebook・recipe・sample・template）と標準の英訳の本文。対象の外のため、上の表に関わる所だけを見た。
- grade・catalog・docs・devcontainer・test-docs の文の表の、日英の全件の照合。
- 機械の検査で拾えない意味の違い。ガイドとコマンドリファレンスの全行を読んだわけではない。

### 5.7. 開いている項目との重なり

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR]]（文書と型の英語化）: 文書の側の D1〜D4・D7・D8・S4 が重なる。
- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（CLI の表示の多言語化）: D5・D6 と、D3 の CLI の部分が重なる。agent への指示はこの epic の対象外なので、J1・S1・S2 は重ならない。J2 が含まれるかは、epic の本文からは決められない。
- E1・E2・S3（英語の文書の読み取り）を扱う項目は、この 2 つの epic の範囲には書かれていない。ほかの開いている項目は、題名だけで重なりを判断した。

### 5.8. 次の作業の案

起票は行っていない。次の順で分けることを勧める。

1. E1・E2（英語の語を足す）と S1（agent の定義に言語の指示を足す）。
2. J2（お知らせの英語の文）と J1（入口の文書への 1 文）。
3. D1〜D8 の訳の直しと S4。D7・S4 は日本語版から直す。
4. S2・S3・J3。S3 は再現で確かめてから決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
