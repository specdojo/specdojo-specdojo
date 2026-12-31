---
specdojo:
  id: prj-0001:xer-t-full-docs-hddn-20261231t193425z-249be52f
  type: exec-result
  task_id: T-FULL-DOCS-HDDN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HDDN/20261231T193425Z-249be52f/plan.md
  started_at: "2026-12-31T19:34:38.368Z"
  completed_at: "2026-12-31T19:43:58.382Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-contracts.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/080-test-specs/cbt-contracts.md` の採点の指摘を直した。executor の報告では blocker と major はすべて直し、判断が要る指摘として F013（`based_on` に一覧の正本を足す指摘）の 1 件を申し送る。
- 一部の条件は行にできておらず、未確認として「メモ / 将来課題」に残っている。対象は `V-01`、`V-02`、`V-20` の一部、通常の終了コードの全コマンドの照合、監視の時間切れの終了コードの値である。
- 分量の指摘（F008）は一部が残る。空白を除いて 19,934 字で、sample の 2.5 倍（約 20,140 字）には収まるが、1.5 倍（約 12,084 字）は超える。
- 足した行のテストの置き場 17 件は、すべて実在することを executor が確かめた。runner が実行した適用対象の検査はすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: 契約の行を足し、仮の置き場 `records/manual-tests/` を登録簿の個票（`PJR-S3VZ` とリリースの個票）の参照に置き換えて、その `_ASSUMPTION_` の行を削った。`_TODO_` の行は、契約の行への追加、未確認のメモ、`_UNDECIDED_` の行に振り分けた。SAC の ID は短い形で残し、リンクの表示名や人の記録の置き場の書き方も短くして分量の増加を抑えた。

## 3. 申し送り

- 判断が要る指摘（F013）: `based_on` に一覧の正本を足す指摘は直していない。カタログの `cbt-contracts` の `depends_on` は `cbt-policy` だけで、`based_on` は `depends_on` の閉包の外を書けない。カタログの `depends_on` を見直すか、rulebook の必須の書き方を直すかの判断が要る。
- F008（分量）: 空白を除いて 19,934 字で、sample の 2.5 倍（約 20,140 字）には収まるが、1.5 倍（約 12,084 字）は超える。行の追加を優先し、リンクの表示名・SAC の併記・人の記録の置き場を短くして増加を抑えた。上限までの余りは約 200 字なので、次に行を足すときは分割か短縮が要る。
- 未確認として「メモ / 将来課題」に残した条件: `V-01` の着手の記録、`V-02` の通知と終了コード、`V-20` の着手と worktree が残らないことと別の provider への切り替え、通常の終了コードの全コマンドの照合、監視の時間切れの終了コードの値。テストを足す作業を登録簿の `todo` に起票することを提案する（executor は起票していない）。
- 影響先の追従: `cbt-policy`・`nfr-security-safety`・`nfr-index`・`sac-security-safety`・`sysd-execution-security` に、`cbt-contracts` を未作成とする記述や暫定の扱いが残る。対象外の文書なので変えていない。本書の確定に合わせて直す必要がある。
- 統合・削除の根拠: 仮の置き場 `records/manual-tests/` は、`cbt-policy` が今の記録の置き場を登録簿の個票の「対応結果」と定めるため、`PJR-S3VZ` と `リリースの個票` に置き換え、`_ASSUMPTION_` の行を削った。SAC の ID は `nfr-index` が併用を求めるため、短い形で残した。`_TODO_` の行は、契約の行への追加、未確認のメモ、`_UNDECIDED_` の行に振り分けた。
- 参照した文書: フェーズ指示の「実装・schema・ほかの正本に照らす」に従い、宣言された入力のほかに、タスク実行の機能仕様、I/F 仕様、実行の守りの設計、`cli` の実装とテストも読み取りだけで参照した。
- 型の気づき（1）: `specdojo:cbt-contracts-rulebook`「契約一覧の列」。1 行にテストの置き場を 1 つしか書けず、自動テストの証拠と人の判定の両方を持つサービスの品質の行を表せない。人の記録を登録簿の個票に残す project の書き方もない。案: 証拠の参照の書き方と、個票を置き場にするときの書き方を足す。
- 型の気づき（2）: `specdojo:cbt-contracts-rulebook` の `based_on`。一覧の正本を必須とする書き方と、`depends_on` の閉包の外を書けない規則が食い違う。案: カタログの `depends_on` にある正本だけを書くと明記するか、カタログの側に正本を並べる手順を足す。
- 型の気づき（3）: `cbt-contracts` の sample は題材が小さく、正本が多い製品では大きさの目安の 1.5 倍と行の網羅を両立できない。案: 一覧の文書は行の数で目安を変えるか、分割の基準を rulebook に足す。
- 作業用の `project/tmp/fix-cbt.mjs` が残っている。削除コマンドに承認が要るため消せなかった。Git の管理外で、実行はしていない。
- 適用外の検証: `specdojo catalog validate`（成果物カタログを含む docs/ja/projects/ の文書を変えておらず、対象の frontmatter も変えていないため）

## 4. 進め方と型の適用

`fully-guided` の磨き込みとして、対象の 1 ファイルだけを直した。置き場の扱いは、今の記録の置き場を登録簿の個票の「対応結果」と定める `cbt-policy` に合わせた。SAC の ID は、`nfr-index` が併用を求めるため残した。分量は行の追加を優先し、表記を短くすることで抑えた。指摘を実装や正本に照らすため、宣言された入力のほかに、タスク実行の機能仕様、I/F 仕様、実行の守りの設計、`cli` の実装とテストも読み取りだけで参照した。F013 は、カタログの `depends_on` が `cbt-policy` だけで、`based_on` は `depends_on` の閉包の外を書けないため直していない。カタログの `depends_on` を見直すか、rulebook の必須の書き方を直すかの判断が要る。
