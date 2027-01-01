---
specdojo:
  id: prj-0001:xer-t-full-docs-z7t0-20261231t213134z-7a95c159
  type: exec-result
  task_id: T-FULL-DOCS-Z7T0
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-Z7T0/20261231T213134Z-7a95c159/plan.md
  started_at: "2026-12-31T21:31:52.718Z"
  completed_at: "2027-01-01T00:58:23.316Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:prj-fact-ledger
---

# Edit Result

## 1. 実施内容

- 事実の台帳 `prj-fact-ledger.md` の下書きを作成しました。内訳は、事実 47 件、足りない事実 16 件、出どころ 15 件です。
- 今回の再開では台帳を変更していません。前回の未完了の原因だった `catalog validate` は、develop の修正が worktree に取り込まれて通り、エラーは 0 件でした。警告は、未作成の文書と廃止した文書への参照だけで、台帳に関するものはありません。
- 対象ファイルの `prettier --check` は差分なし、`markdownlint-cli2` は指摘 0 件でした。親の runner が実行して適用した検査も、すべて passed です。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/020-project-definition/prj-fact-ledger.md`: 事実の台帳の下書きを新規に作成しました。事実 47 件、足りない事実 16 件、出どころ 15 件を記載しています。

## 3. 申し送り

- 進め方: 新しい聞き取りはしていない。人の答えは登録簿の決定・個票から、実装は cli の commit 7865a477 から取った。対象成果物に `_CONTEXT_` の指示は無い。カタログの `depends_on` が空のため `based_on` は書かず、出どころの章で示した。
- 登録簿の件数 2,349 は、台帳に記録した管理リポジトリの commit ea12e8619 の時点の値である。その後に PJR-7T8H が加わり、今の HEAD では 1 件多い。
- 型の気づき 1: specdojo:prj-fact-ledger-rulebook の推奨 Frontmatter 項目。出どころにした SpecDojo の文書を `based_on` に書くとあるが、台帳はカタログの `depends_on` が空で、書くと catalog validate の閉包の検査に落ちる。直し方の案: `based_on` は書かず、出どころの章で示すと明記する。
- 型の気づき 2: specdojo:prj-fact-ledger-rulebook の全体方針。最初の文書より先に作る前提で、既に ready の文書がある途中のプロジェクトで後から作る場合の扱いが無い。直し方の案: 既存の文書を出どころにしてよいことと、後の文書の `depends_on`・`based_on` に台帳を足すかの判断を追記する。
- 型の気づき 3: specdojo:prj-fact-ledger-rulebook の足りない事実の追跡先。登録簿の項目だけを想定し、既存の文書の中に書かれた未決事項を引く書き方が無い。直し方の案: 文書 ID と見出しで引いてよいと追記する。
- question の候補 M-01（PO、最初の GO / Not GO の判断の前まで）: 何を初期公開の日とするか。答え: npm の最初の公開日 / GO の判断の後の公開日。お勧めは後者（SC-04〜SC-06 が GO の後の利用を測るため）。変わる文書: 憲章、スコープ、成功基準。
- question の候補 M-07（PO、stsd-register-entry の確定前）: 項目を終えるときの承認の証跡を CLI で強制するか。答え: する / しない。お勧めはしない（今の動きで、種類により要る承認が違うため）。変わる文書: 登録簿の状態の定義、終了の業務ルール。
- question の候補 M-08（PO、ARC が案を出す、外部結合テストの前まで）: Git のリモートの認証の標準と操作の時間上限。選べる答えとお勧めは、ARC の案を待つ。変わる文書: ifx-cmd-git-cli、非機能の要件。
- question の候補 M-09（PO、サイトの運用の文書の確定前）: 文書サイトの可用性の目標値。答え: 置かない / 月ごとの稼働率を置く。お勧めは置かない（外部の無料の配信に頼り、こちらで直せないため）。変わる文書: サイトの配信の設計、運用手順、非機能の要件。
- question の候補 M-10（PO・PM、stsd-deliverable の確定前）: 後継の無い draft の終え方。答え: deprecated にする / ファイルを消す。お勧めは前者（参照が切れないため）。変わる文書: 成果物の状態の定義、廃棄の業務ルール。
- question の候補 M-13（PO・BA、SC-01 と SC-03 は代表試行の前、SC-05 は回答を集める前）: 重大な不一致・共有・有効回答の判定の決まり。選べる答えとお勧めは、代表課題が決まるまで作れない。変わる文書: 成功基準、業務の受入の条件。
- 仮置き M-15: じぶんごとプラネットの公開されていない運用の記録は、公開情報の範囲だけで書く。公開元へ聞くかは、現状の文書の確定前に PO が決める。
- 文書の食い違い M-12（仮置き）: cxd-specdojo と ifx-index は CLI が gh を起動しないと書くが、実装（src/git/github-checks.ts）と ifx-cmd-github-cli は、`wait-checks` と `guarded-push --wait-checks` が読み取りのために起動するとしている。ARC が 2 文書を直す作業の起票が要る。
- 後の文書: prj-overview などのカタログの `depends_on` に台帳が入っていない。足すかは、カタログの担当が決める。
- 無効の定期処理 rtn-exec-cycle は、説明が 1 時と 6 時、cron が 6 時だけで食い違う（M-16、記録だけ）。
- 再発の防止の案: cli の product 文書の `based_on` を変えたときも catalog validate を適用するか、親の検証に加える。今回の前の失敗は、変更が cli だけのタスクで適用外として通った文書が原因だった。

## 4. 進め方と型の適用

新しい聞き取りはしていません。人の答えは登録簿の決定と個票から取り、実装の事実は cli の commit 7865a477 から取りました。対象成果物に `_CONTEXT_` の指示はありません。カタログの `depends_on` が空のため、`based_on` は書かず、出どころの章で根拠を示しました。登録簿の件数 2,349 は、台帳に記録した管理リポジトリの commit ea12e8619 の時点の値です。人の判断が要る事項、仮置き、文書の食い違いは、申し送りに記録しています。
