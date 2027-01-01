---
specdojo:
  id: prj-0001:xer-t-full-docs-7xzs-20270101t035930z-a1301997
  type: exec-result
  task_id: T-FULL-DOCS-7XZS
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7XZS/20270101T035930Z-a1301997/plan.md
  started_at: "2027-01-01T03:59:44.474Z"
  completed_at: "2027-01-01T04:15:29.359Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-contracts.md
---

# Edit Result

## 1. 実施内容

- 契約一覧の採点で残った指摘のうち、F001〜F008 に対応して直した。
- F009（`based_on`）は直さず、判断が要る指摘として申し送った。`based_on` に正本を足すには、先に成果物カタログの `depends_on` を見直す必要がある。
- 後からできた `bac-*` 10 件と `nfr-*` 7 分冊は、テスト方針に段と関門がないため、未仕分けの `_TODO_` とした。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: agent の evidence の契約 6 行と、plan に沿って作業することの行を足した。`リリースの個票` の引き方を定めた。未作成と書いていた `cbt-test-code` と `cbt-smoke` は、参照に直した。本書を未作成とする古いメモの行、決定済みの未決事項、前置き文などは削除または統合した。

## 3. 申し送り

- F005（分量の指摘）: 修正後の文字数や sample との比は、executor の evidence に測定結果がない。上限内に収まったかは未確認で、次の採点で確かめる必要がある。
- 判断が要る指摘（F009）: rulebook は一覧に載せる正本（NFR・BAC・SAC・I/F 仕様など）を `based_on` に求めるが、成果物カタログの `cbt-contracts` の `depends_on` は `cbt-policy` だけで、`cbt-policy` の `depends_on` は空である。閉包の外の ID を `based_on` に書くと `catalog validate` が失敗する決まりのため直していない。案: `dct-test-specs.yaml` の `depends_on` に正本の文書を足してから `based_on` を直す。
- 判断が要ること: 後からできた `bac-*` 10 件と `nfr-*` 7 分冊の、母集団への仕分けと行の追加。先に `cbt-policy` に段・関門・記録の置き場を足す必要がある。非機能要件だけで 50 行を超え、今の 1 文書に足すと分量の上限（sample の 2.5 倍）を超えるため、分野ごとに契約一覧を分けるか上限を見直すかも決める。下書きの規模の作業なので draft で行う。
- 起票の候補 1: `ifx-file-agent-evidence` の `OD-01`〜`OD-04` の照合。本文では、`ARC` が起票して整理し `PO` が決める案を `_ASSUMPTION_` とした。役割の確認が要る。
- 起票の候補 2: テストの照合の不足（`V-01`・`V-02`・`V-20`、終了コード、`TC-02`・`TC-03`・`TC-11`・`TC-12`）。`QE` が起票して整理し、`DEV` がテストを足す。`TC-11`・`TC-12` は対応するテストを見つけられず、置き場だけを決めた。
- ほかの文書に残る古い記述（本タスクでは変更していない）: `nfr-index` は 7 分冊と `cbt-contracts`・`cbt-policy` を未作成とし、`cbt-policy` は 7 分冊と `cbt-smoke` を未作成とし、`cbt-smoke` は契約一覧に自分を未作成とする記述が残ると書いている。
- 進め方と型の適用: 章構成は既存の文書を保ち、rulebook の列と並び順（自分か相手か → 階層）に合わせて行を足した。sample は形式の確認だけに使った。「未作成」の確認のため、phase の指示に従い `cbt-test-code`・`cbt-smoke`・`cbt-consistency`・`nfr-*`・`sac-*`・`bac-*` を読み、行の根拠として I/F 仕様 2 件、`リリースの個票` の引き方の根拠として登録簿の一覧、置き場の確認として `cli:tests/src/exec/` を読んだ。
- 削除・統合した記述: 本書を未作成とする記述についてのメモの行（本書は既にあり、残る記述は上の申し送りに移した）、ほかの非機能要件を未作成とする対象外の行（`_TODO_` の行に置き換えた）、契約とテストの名前の対応の未決（`cbt-test-code` で決定済み）、サービスの品質の各行の `SAC-SEC-*` の括弧（同じ末尾番号で引けると章の冒頭に書いた）、表の前の前置き文、リンクの長い表示名。
- 型の気づき 1: `specdojo:cbt-contracts-rulebook` の「推奨 Frontmatter 項目」。`based_on` に一覧の正本を必須とするが、カタログの `depends_on` が `cbt-policy` だけだと満たせない。直し方の案: 正本を `depends_on` に入れることをカタログの作成側の型に書くか、閉包に含まれるものだけでよいと rulebook に書く。
- 型の気づき 2: `specdojo:cbt-contracts-rulebook` の「検査の母集団の表」。母集団の項目には必ず行を置くとし、外すには担保先が要るため、正本はできたが段と関門が未定の要求を書く区分がない。直し方の案: 扱いに `保留` を足し、メモ / 将来課題に同じ論点を置く条件で認める。
- 型の気づき 3: `specdojo:cbt-contracts-rulebook` の「契約一覧」の記述ガイドと sample。契約の数が多いプロダクトでは 1 契約 1 行の決まりだけで sample の 2.5 倍に達する。直し方の案: 契約一覧を分野ごとの文書に分ける条件を足す。
- `tmp/edit-contracts.mjs` は使わなかった作業用のスクリプトで、削除のコマンドが許可されず残っている。commit の対象外なので、worktree の片付けのときに消えればよい。

## 4. 進め方と型の適用

章構成は既存の文書を保ち、rulebook の列と並び順（自分か相手か、次に階層）に合わせて行を足した。sample は形式の確認だけに使った。 「未作成」の記述を確かめるため、`cbt-test-code`・`cbt-smoke`・`cbt-consistency`・`nfr-*`・`sac-*`・`bac-*` を読んだ。行の根拠として I/F 仕様 2 件を、`リリースの個票` の引き方の根拠として登録簿の一覧を読み、置き場は `cli:tests/src/exec/` で確認した。 削除・統合した記述は次のとおり。 - 本書を未作成とする記述についてのメモの行。本書は既にあるため削除し、ほかの文書に残る古い記述は申し送りに移した。 - ほかの非機能要件を未作成とする対象外の行。`_TODO_` の行に置き換えた。 - 契約とテストの名前の対応の未決事項。`cbt-test-code` で決定済みである。 - サービスの品質の各行にあった `SAC-SEC-*` の括弧。同じ末尾番号で引けることを章の冒頭に書いた。 - 表の前の前置き文と、リンクの長い表示名。 残した論点は、理由と次のアクションを申し送りに記載した。F009 はカタログの `depends_on` の判断が必要である。`bac-*` と `nfr-*` の仕分けは、先に `cbt-policy` へ段・関門・記録の置き場を足す必要がある。
