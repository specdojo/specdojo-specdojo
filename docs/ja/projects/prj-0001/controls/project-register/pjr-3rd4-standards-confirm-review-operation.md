---
specdojo:
  id: prj-0001:pjr-3rd4-standards-confirm-review-operation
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
  registered_at: "2026-12-28T05:10:19Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T05:57:50Z"
  conclusion: 運用と命名の標準 7 件を見直した。確定してよい 3 件、直してから 1 件、判断待ち 3 件。直しと判断待ちは、別の項目にした。
---

# PJR-3RD4 運用と命名の標準 7 件を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で標準を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 標準は specdojo-cli の日本語の文書の standards のフォルダにある。indie が型の確定（ready）を進めており、標準も同じ進め方にする。ready にするのは indie の判断の後である

## 3. 完了条件

- 対象の標準（`git-branching-standard`・`id-and-file-naming-standard`・`schema-versioning-standard`・`translation-standard`・`job-definition-standard`・`people-and-organization-definition-standard`・`test-document-scope-standard`）を 1 つずつ全文読み、次を確かめてある。その標準に従って初めて書く人（AI を含む）が迷わず書けるか。ほかの標準・型・ガイドとの矛盾や重なりが無いか。実際の型と文書が、その標準に従っているか。事実の誤りと、実在しないコマンド・ファイル・項目への参照が無いか。確定した後に変えると利用者が困る決まりが、今のままでよいか
- 標準ごとに「確定してよい」「直してから確定」「indie が決める」のどれかに判定し、1〜2 文の理由と、その標準の要点を 2〜3 文で書いてある。決めることには、選択肢とお勧めがある
- 指摘は、該当の箇所を読み直すか、使い捨てのリポジトリで再現して、正しいことを確かめてある。確かめられなかったものは、その旨を分けて書く
- 指摘ごとに、場所（ファイルと行）・起きること・重さ（公開の前に直す／次の版で直す／直さなくてよい）・直し方の案がある。言い回しや好みの指摘は載せない
- 問題が無かった観点も、何を確かめて無いと判断したかを 1 行ずつ書いてある
- 調べるだけで、個票のほかのファイルは変えない。試すときは、OS の一時の置き場に作ったリポジトリだけを使う
- 個票に場所を書くときは、製品のファイルを「specdojo-cli の `src/` の下の何」のように文で書き、`cli:` で始まる書き方を使わない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                           |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------------------------------ |
| 1   | 対象と、守るべき決まりを読む   | DEV  | done | 標準 7 件と `standard-authoring-standard` を全文読んだ                         |
| 2   | 観点ごとに確かめ、再現する     | DEV  | done | 該当の箇所・schema・実装を読み直した。コマンドを流す再現はできず、分けて書いた |
| 3   | 判定と直すことを対応結果に書く | DEV  | done | 判定 7 件、決めること 3 件、指摘 10 件を書いた                                 |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `docs/ja/specdojo/standards/` の下の対象 7 件を 1 つずつ全文読み、完了条件の 5 つの観点で確かめた。変えたファイルはこの個票だけである。
- 指摘は、標準の該当の行と、参照先の文書・schema・実装を読み直して確かめた。行の番号は、この run の worktree の specdojo-cli のものである。
- 判定は、確定してよい 3 件、直してから確定 1 件、indie が決める 3 件である。
- _ASSUMPTION_: 「公開の前に直す」は「`ready` に上げる前に直す」と読んだ。「次の版で直す」は、確定した後の改訂で足りるものである。

### 5.2. 判定と要点

- `git-branching-standard`: **indie が決める**
  - 理由: 単独運用で `main` へ昇格する道が標準の上に無く、決めないと単独の利用者は標準に従えない（決めること D-1）。ほかに、確定の前に直す指摘が 1 件ある（G-1）。
  - 要点: `main`・project の統合ブランチ・feature・exec・sync・release・hotfix の名前、分岐元、統合先を定める。統合ブランチへ入る変更を 3 層に分け、単独運用と複数人運用で要る保護を分ける。`main` への昇格は merge commit だけを使う。
- `id-and-file-naming-standard`: **直してから確定**
  - 理由: 予約語の表に、実際には使わない `rules` が残り、型の文書のサフィックスの一覧と食い違う（I-1）。ID の形と解決の決まりそのものは、実装と合っている。
  - 要点: 文書の ID を、プロダクト文書は `<local-id>`、プロジェクト文書は `<project-id>:<local-id>`、型の文書は `<authority>:<local-id>` とする。ID は変えず、ファイル名は変えてよい。翻訳は原文と同じ ID を持つ。
- `schema-versioning-standard`: **確定してよい**
  - 理由: 版を上げる条件、移行のお知らせのキー、参照の書き替え先が、schema と設定の実物に合っていた。残る `_UNDECIDED_` の 3 件は `v2` を出すときに決めると本文が定めており、今の決まりを妨げない。
  - 要点: schema の版はディレクトリ名 `v<N>` だけで表し、既存の文書が検査に落ちる変更と意味を変える変更だけ `v2` に上げる。`v2` の後も `v1` を 2 つ後の minor まで同梱し、移行のお知らせを必ず足す。
- `translation-standard`: **確定してよい**
  - 理由: 訳語・強さ・構造の決まりが、用語集と検査の実装に合っていた。指摘は適用範囲の書き足し 1 件で、次の版で足りる（T-1）。
  - 要点: 日本語を正本とし、訳で足さない・削らない。訳語は用語集の `englishName`、規則の強さは固定の対応で訳す。見出し・ID・リンク・コードブロック・表・翻訳元の版は原文と一致させ、検査が error にする。
- `job-definition-standard`: **確定してよい**
  - 理由: 本文のキー・値・コマンドが `job.schema.yaml` とリファレンスに合っていた。指摘は記述例の nickname 1 件で、例は動く（J-1）。
  - 要点: 手順は runner、判断は agent に分け、手順を `task.description` に書かない。agent は nickname で指名する。同じ論理実行が同じ Run になるよう、template の値と冪等キーを決める。
- `people-and-organization-definition-standard`: **indie が決める**
  - 理由: 本文はロールを足せると読めるが、schema と CLI は 8 つのコードしか受け付けない（決めること D-2）。ほかに、確定の前に直す指摘が 1 件ある（P-1）。
  - 要点: Role を中心に置き、タスクの `owner` には Role code、実行する主体は `--by` の nickname で書く。標準の 8 ロールを規模に合わせて兼務する。agent は最終の判断を代わらない。
- `test-document-scope-standard`: **indie が決める**
  - 理由: `status` が `deprecated` で、`specdojo kata confirm` は `draft` しか上げない。確定の対象から外すかを決める（決めること D-3）。
  - 要点: 旧試験の型 11 種類について、戦略・レベル別の概要・対象別のカタログに何を書き、何を書かないかを定めていた。2026-12-15 に非推奨となり、新しい文書には適用しない。

### 5.3. 決めること

- D-1: 単独運用で `main` へ昇格するときの承認（`git-branching-standard`）
  - 場所: `git-branching-standard.md` の 245 行（`main` は運用規模によらず最低 1 名の承認）、312 行と 318 行（`develop → main` 昇格は自己承認を数えない）。specdojo-cli の `docs/ja/specdojo/guides/` の `branch-workflow-guide.md` の 444 行は、独立した承認者がいない間は merge を保留すると書く。
  - 起きること: 承認者のいない単独の利用者は、標準に従うと `main` へ昇格できず、版を出せない。188 行は層2 にだけ単独運用の代替（手元の差分確認と `--no-ff` の merge）を認めている。
  - 選択肢 A: 今のままにし、単独では昇格を保留する。
  - 選択肢 B: 単独運用の間は、merge commit の方式と必須の検査の合格を守り、本人の確認で昇格できると明記する。独立した承認者が加わった時点で、今の条件に戻す。
  - 選択肢 C: 承認を推奨に下げる。
  - お勧め: B。層2 の代替と同じ考え方で書け、後から厳しくする必要がない。C は複数人運用の条件まで弱く読める。
- D-2: 標準の 8 つのほかにロールを足せるか（`people-and-organization-definition-standard`）
  - 場所: `people-and-organization-definition-standard.md` の 93〜102 行（ロールを追加する目安）。specdojo-cli の `docs/specdojo/schemas/v1/` の `pm-roles.schema.yaml` の 96 行は `code` を 8 つの `enum` に限り、`src/exec/` の `core.ts` の 56 行と 306〜307 行は `--owner` に 8 つだけを受け付ける。`pm-organization-rulebook.md` の 55 行は「独自ロール」の採否を書かせる。
  - 起きること: 目安に従ってロールを足すと、`pm-roles.yaml` が schema の検査に落ちる。
  - 選択肢 A: ロールは 8 つに固定すると本文に書き、足したい責務は `project_note` とタスクの分け方で表すと書く。「独自ロール」の語も rulebook から外す。
  - 選択肢 B: schema の `enum` をパターンに広げ、CLI の `--owner` も `pm-roles.yaml` と照らす形に変える。
  - お勧め: A で確定する。後から B へ広げるのは制約の緩和で互換を保てるが、足せると確定した後に固定へ戻すと利用者の定義が壊れる。
- D-3: 非推奨の標準を確定の対象にするか（`test-document-scope-standard`）
  - 場所: `test-document-scope-standard.md` の 5 行（`status: deprecated`）と 12 行。
  - 選択肢 A: 確定の対象から外し、`deprecated` のまま置く。
  - 選択肢 B: 本文を、後継の型への案内だけに縮める。
  - お勧め: A。参照元の `tsp-index-rulebook.md`（23 行、これも `deprecated`）が責務の境界の正本として指しており、本文を縮めると旧試験の型を使い続ける利用者の参照先が無くなる。

### 5.4. 指摘

- G-1: 常設 worktree の名前を 5 つに限っている（`git-branching-standard`）
  - 場所: `git-branching-standard.md` の 51 行と 54 行。
  - 起きること: `<name>` を `claude-work`・`codex-work`・`copilot-work`・`qwen-work`・`gemma-work` の「いずれか」と定めるが、起動スクリプト（specdojo-cli の `tools/worktree/` の `open-agent-worktree.sh` の 14〜19 行）は英小文字・数字・ハイフンの名前なら何でも受ける。opencode や Antigravity の利用者は、決まりの外の名前を付けることになる。54 行の「起動スクリプト」は名前が無く、このスクリプトは npm package に入らない（`orchestrator-operation-guide.md` の 78 行）。
  - 重さ: 公開の前に直す。
  - 直し方の案: `<name>` を「英小文字・数字・ハイフンで、agent が分かる名前（例: `claude-work`）」とし、一覧を例に下げる。起動スクリプトが SpecDojo 本体のリポジトリにだけある旨を 1 行足す。
- I-1: 予約語の表が、型の文書のサフィックスと合わない（`id-and-file-naming-standard`）
  - 場所: `id-and-file-naming-standard.md` の 570〜579 行。対になるのは 249 行。
  - 起きること: 表は `rules` を予約語に挙げるが、249 行のサフィックスの一覧にも、`docs/ja/specdojo/` の下の実際の ID にも `-rules` は無い。`standard`・`rulebook`・`recipe`・`sample`・`template` は表に無い。初めての人が `<subject>-rules` と名付けうる。570 行と 591 行の見出しに、改訂の跡の「（更新）」も残る。
  - 重さ: 公開の前に直す。
  - 直し方の案: 表を 249 行の 8 つと `index`・`common` に合わせる。見出しの「（更新）」を外す。
- I-2: 型の置き場の `<種類>s` が、考え方の文書に当たらない（`id-and-file-naming-standard`）
  - 場所: `id-and-file-naming-standard.md` の 130〜131 行。
  - 起きること: 置き場を `docs/ja/specdojo/<種類>s/` と定めるが、考え方の文書の実際の置き場は `docs/ja/specdojo/philosophy/` で、`s` が付かない。
  - 重さ: 次の版で直す。
  - 直し方の案: 表の下に「`philosophy` は `philosophy/` に置く」と 1 行足す。
- I-3: 型の local-id の形に、分割した文書と `defaults/` の例外が無い（`id-and-file-naming-standard`）
  - 場所: `id-and-file-naming-standard.md` の 242〜249 行。
  - 起きること: local-id は末尾を文書種別のサフィックスにすると定めるが、`command-reference-setup` など分割した 6 件と、`defaults/` の `pm-review-viewpoints` は当たらない。分割の形は `reference-authoring-standard.md` の 46 行が定めており、命名標準だけを読む人は違反と読む。
  - 重さ: 次の版で直す。
  - 直し方の案: 分割した文書は `<親の local-id>-<区分>` とし、正本は各記述標準だと 1 行足す。`defaults/` の YAML の扱いも 1 行で書く。
- I-4: 必須の「禁止事項」の章が無い（`id-and-file-naming-standard`）
  - 場所: `id-and-file-naming-standard.md` の 544 行（`NGパターン`）。決まりは `standard-authoring-standard.md` の 53〜65 行。
  - 起きること: 記述標準は「禁止事項」の章を省かないと定めるが、この標準は同じ役目の章を `NGパターン` と名付け、その後ろに 4 つの章が続く。
  - 重さ: 次の版で直す。
  - 直し方の案: 章の名前を「禁止事項」に変える。章のタイトルで指している文書が無いかを先に検索する。
- I-5: prefix の表に、rulebook の無い種別がある（`id-and-file-naming-standard`）
  - 場所: `id-and-file-naming-standard.md` の 615 行（エージェント実行戦略 `exec-strategy-`）と 621 行（決定ログ `pm-decision-log`）。
  - 起きること: 593 行は、表に無い種別と分割の命名を rulebook に委ねるが、この 2 行は対応する rulebook が specdojo-cli の `docs/ja/specdojo/rulebooks/` に無い。決定の rulebook は非推奨の `dec-rulebook.md` だけである。
  - 重さ: 次の版で直す。
  - 直し方の案: 行を外すか、rulebook の無い種別だと分かる注を付ける。
- T-1: YAML と雛形の翻訳が、適用範囲と翻訳元の版の決まりから抜けている（`translation-standard`）
  - 場所: `translation-standard.md` の 19 行と 123 行。`id-and-file-naming-standard.md` の 75 行も同じである。
  - 起きること: 対象を「同じ相対パスの Markdown」とし、翻訳元の版を `translated_from` に書くと定める。実際には YAML と `exec-templates` の翻訳があり、版は `docs/en/translated-from.yaml` に 92 件書かれている（決まりは `document-metadata-standard.md` の 314 行）。YAML の sample を訳す人は、この標準が当たるか、版をどこへ書くかが分からない。
  - 重さ: 次の版で直す。
  - 直し方の案: 適用範囲に YAML と `exec-templates` を足し、版の置き場は `document-metadata-standard` を参照と 1 行書く。構造の検査が Markdown だけを見ることも書く。
- J-1: 記述例の nickname が別名である（`job-definition-standard`）
  - 場所: `job-definition-standard.md` の 167 行、175〜176 行、181 行。
  - 起きること: 例の `claude-reporter` と `claude-expert-review-executor` は、specdojo-cli の `templates/` の `init-agent-members.yaml` の 362〜372 行で別名（`aliases`）として残る古い名前である。例は動くが、66 行の「登録済みのメンバーと完全一致させる」と合わない。
  - 重さ: 次の版で直す。
  - 直し方の案: `sonnet-reporter` と `opus-review-executor` に置き換える。
- P-1: 定義の無い「最小運用・標準運用・拡張運用」で必須の範囲を決めている（`people-and-organization-definition-standard`）
  - 場所: `people-and-organization-definition-standard.md` の 199 行、201 行、212 行、231 行。
  - 起きること: RACI とステークホルダー登録簿を使う条件、担当の展開の 2〜6 を適用する条件を、この 3 つの語で決めている。この語はこの標準と `pm-raci-rulebook.md` の 23 行（この標準を指し返す）にしか無く、どこにも定義が無い。規模は「小規模・中規模・大規模」で定めており、どれに当たるかを判定できない。
  - 重さ: 公開の前に直す。
  - 直し方の案: 「規模別の採用パターン」の小規模・中規模・大規模に書き直す。語を残すなら、同じ章で規模との対応を定める。
- P-2: WBS の置き場が分からない（`people-and-organization-definition-standard`）
  - 場所: `people-and-organization-definition-standard.md` の 18 行、222〜225 行、275 行、355〜356 行。
  - 起きること: 「WBS Item の `owner`」を担当の出発点にするが、SpecDojo に WBS という成果物も schema も無い（`docs/specdojo/schemas/v1/` では `dct.schema.yaml` と `pm-roles.schema.yaml` の説明文に語が出るだけ）。初めての人は、`owner` をどこに書くかが分からない。
  - 重さ: 次の版で直す。
  - 直し方の案: 成果物カタログと Schedule の戦略のどこに当たるかを 1 行で書くか、WBS の語を外す。

### 5.5. 問題が無かった観点

- `git-branching-standard`
  - 迷わず書けるか: 名前・分岐元・統合先・削除の条件が表にそろう。`hotfix/<topic>` と `hotfix/<版>` の違いは 44 行が説明している。G-1 と D-1 のほかに迷う箇所は無かった。
  - 矛盾と重なり: 手順は `branch-workflow-guide`、設定は `specdojo-config-reference` へ委ねており、sync の種類と既定の名前は設定リファレンスの「`sync` のキー」と一致した。
  - 実物が従っているか: exec ブランチの `exec/` の名前（`src/exec/` の `worktree.ts`）と、プロダクトリポジトリだけ `release/`・`hotfix/` を送れる動き（`src/git/` の `guarded-push.ts` の 71〜72 行）が本文と合った。
  - 事実と参照: 挙げているコマンド（`register branch-check` など 4 つ、`guarded-push`、`push-range`、`config scaffold --lefthook --protect-main`）、設定キー、章のタイトル 7 件、skill、`tools/protect-main-push.mjs` が実在した。
  - 確定後に困る決まり: ブランチ名と昇格の方式は実装と一致しており、D-1 のほかに変える必要は見つからなかった。
- `id-and-file-naming-standard`
  - 迷わず書けるか: ID の 3 つの形、参照の書き方、ファイル名の決まりは、例と NG の例で判定できる。指摘は周辺の表だけである。
  - 矛盾と重なり: メタ情報の置き場は `document-metadata-standard`、構成は `docs-structure-guide` へ委ねており、I-3 と I-4 のほかに食い違いは無かった。
  - 実物が従っているか: `docs/ja/specdojo/` の下の ID を一覧し、I-3 の 7 件を除いてサフィックスの形に合うことを確かめた。
  - 事実と参照: `project-id` の正規表現（`src/init/` の `init.ts` の 253 行）、`based_on` の解決の順（`src/catalog/` の `build-references.ts` の 111〜131 行）、authority ごとの置き場（`src/kata/` の `kata.ts`）、`index-config.yaml` の `locales`、`sidebar-config.ts` の 2 つの定数、`completed_deliverables`、挙げているコマンドが本文と合った。
  - 確定後に困る決まり: ID の形と解決の順は実装と一致しており、変える必要は見つからなかった。
- `schema-versioning-standard`
  - 迷わず書けるか: 版を上げる変更と上げない変更が表と例で判定でき、確かめ方のコマンドもある。
  - 矛盾と重なり: イベントの版は `record-event-versioning-guide` に委ねており、指している章「版を上げる変更と上げない変更」が実在した。
  - 実物が従っているか: schema は `v1` だけで、`CHANGELOG.md` に「移行の注意」が 13 か所ある。0.20.0 の「完了条件」の列の必須化は rulebook の決まりで、schema の検査にかからないため、この標準の違反ではない。
  - 事実と参照: `notice.schema.yaml` のキー（`applies_when`・`versions`・`steps`・`run`・`edit_config`・`manual`・`verification`・`when`・`version`・`before_update`）、`.remarkrc.yaml` の `schemaRules` と `schemas`、`templates/notices/`、移行の道具（`src/migrations/`）が実在した。
  - 確定後に困る決まり: `v1` を 2 つ後の minor まで同梱する約束は推奨（should）で書かれており、今のままでよい。
- `translation-standard`
  - 迷わず書けるか: 訳語・文体・強さ・訳さないものが、表と例で決まる。
  - 矛盾と重なり: 「確定」と「完了条件」の訳は、用語集（specdojo-cli の `docs/ja/product/` の下の `gl-kata.yaml` の 352〜356 行と 593〜596 行）と一致した。
  - 実物が従っているか: 対象 6 件を含む標準 16 件の英語版が `docs/en/specdojo/standards/` にある。検査の結果そのものは流せなかった（確かめられなかったことに書く）。
  - 事実と参照: 構造の検査の 6 種類（見出し・ID・リンク・コードブロック・表・翻訳元の版）と用語の warning、`--strict`、本文 3 回以上の条件が、`packages/docs-lint/src/` の実装と合った。`kata confirm` が `status` だけの変更で版を合わせる動きも、`src/kata/` の `confirm.ts` と合った。
  - 確定後に困る決まり: 訳語の正本を用語集に置く決まりは、検査の既定の用語集の場所と一致しており、今のままでよい。
- `job-definition-standard`
  - 迷わず書けるか: 手順と判断の切り分けが表で判定でき、値の判定基準と記述例がある。
  - 矛盾と重なり: 実行の仕組みは製品の設計書、運用は `routine-operation-guide` に委ねている。18 行の製品の文書への wikilink は、specdojo-cli の `tests/docs/specdojo/` の `shipped-doc-links.test.ts` が認める形である。
  - 実物が従っているか: 記述例は、`job.schema.yaml` の必須（`id`・`name`・`task`・`run`、`precondition` の `command` と `skip_when`、`analysis` の `agent` と `description`）を満たす。
  - 事実と参照: `proficiency` の 5 つの値、`skip_when`、`partial_exit_code`、`lock_wait_seconds`、`completion` の必須、`advance_on` の値、延期の終了コード 75、出力の上限 64 KiB、`job checkpoint seed` と `--carry-from`、`--review-by` などのオプションが、schema・実装・リファレンスと合った。
  - 確定後に困る決まり: キーの形は schema を正本にしており、本文で二重に定めていないため、今のままでよい。
- `people-and-organization-definition-standard`
  - 迷わず書けるか: `owner` と `roles` と `--by` の違いは、表と例で判定できる。P-1 と P-2 のほかに迷う箇所は無かった。
  - 矛盾と重なり: ファイルごとの書き方は 6 つの rulebook に委ねており、どれも実在した。D-2 のほかに食い違いは無かった。
  - 実物が従っているか: 標準の 8 ロールの名前とコードは、`src/shared/` の `standard-roles.ts` と一致した。
  - 事実と参照: 最小構成例は `pm-members.schema.yaml` と `agent-members.schema.yaml` の必須を満たす。nickname の重複は `src/shared/` の `specdojo-members.ts` が、`owner` と `pm-roles.yaml` の照合は Schedule の生成が検査しており、「整合性ルール」の表と合った。
  - 確定後に困る決まり: `owner` に Role code だけを書く決まりは実装と一致しており、D-2 のほかに変える必要は見つからなかった。
- `test-document-scope-standard`
  - 迷わず書けるか: 新しい文書には適用しないと冒頭にあり、後継の型への案内がある。
  - 矛盾と重なり: 冒頭で、rulebook と食い違うときは rulebook を優先すると定めている。
  - 実物が従っているか: 参照元は `tsp-index-rulebook.md` の 1 件で、これも `deprecated` である。有効な文書からの参照は無かった。
  - 事実と参照: 後継として挙げる Contract-Based Testing の rulebook 5 件が実在した。
  - 確定後に困る決まり: 非推奨のため当たらない。扱いは D-3 で決める。

### 5.6. 確かめられなかったこと

- 使い捨てのリポジトリでの再現はしていない。executor の sandbox では、specdojo-cli の worktree を対象にした検査のコマンド（`specdojo-docs-lint translation-structure` など）と、書式を指定した `git log` の実行に承認が要り、OS の一時の置き場への書き込みもできなかった。このため、指摘と「問題が無かった観点」は、文書・schema・実装を読んで確かめたものである。
- 記述例の YAML を schema の検査に通すこと（`job-definition-standard` と `people-and-organization-definition-standard`）は、流せなかった。schema の必須と許可値を読んで合うことを確かめた。
- 英語版が `specdojo-docs-lint translation-structure` を通ることは、流せなかった。親の検証の `npm run test:docs` に任せる。
- D-1 について、specdojo-cli の `main` の実際の保護の設定と、これまでの昇格の承認の実績は、GitHub の設定と履歴を見られないため確かめていない。標準の本文とガイドの食い違いだけを確かめた。
- `schema-versioning-standard` の「modeline も検査を省く宣言もない YAML はエラーにする」と、`@specdojo/update` の `--dry-run`・`--yes` の動きは、実行して確かめていない。

### 5.7. 残課題

- 決めること D-1〜D-3 は indie の判断を待つ。
- 「公開の前に直す」の 3 件（G-1・I-1・P-1）と「次の版で直す」の 7 件は、この個票では直していない。直すときは別の個票にする。
- 標準の `status` は変えていない。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]
- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:job-definition-standard|Job 定義標準]]
- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]
- [[specdojo:test-document-scope-standard|テストドキュメントスコープ定義標準]]
- [[specdojo:standard-authoring-standard|Standard 記述標準]]
