---
specdojo:
  id: prj-0001:pjr-733j-weekly-report-unreadable-records
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: QE
  registered_at: "2026-12-24T23:19:55Z"
  completed_at: "2026-12-25T19:30:05Z"
  conclusion: 週次進捗報告は、記録が読めずに止まっても、agent が正常終了すると「変更なし」として終わり、直した後も作り直せないと分かった。Job の定義の直し方の案を個票に書き、5 通りの止まり方の結合テストを足した
  derived_from:
    - PJR-MFS4
---

# PJR-733J 記録が読めないときの週次進捗報告の失敗の扱いを確かめる

## 1. 概要

記録が読めず報告を作らずに停止したとき、job run が失敗として残るかを確認していない。初回の報告の前に確かめ、残らなければ Job の定義を見直す

## 2. 入力

- 2026-12-25 の [[prj-0001:pjr-gvmg-tza8-triage-docs]] の照合で、設計の未決の追跡先が無いことが分かり、起票した
- 追跡の元: [[prj-0001:bds-progress-report]] の「記録欠落時の停止」

## 3. 完了条件

- 読めない記録を用意した試行で、報告が作られず、job run の状態がどう残るかを確かめてある。
- 失敗として残らないときは、Job の定義の直し方の案を対応結果に書いてある（保護された設定は書き換えない）。
- 設計の「記録欠落時の停止」の記述を、確かめた結果に合わせてある。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                  |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 壊れた記録での試行で、止まり方により `failed` と `noop` に分かれることを確かめた                                      |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 試行を結合テストにし、設計 2 件を直した。Job の定義は保護された設定なので案だけを書いた。product の設計に英語版は無い |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 追加した結合テスト 5 件が成功                                                                                         |

## 5. 対応結果

### 5.1. 確かめた結果

`job-weekly-report` と同じ形の Job を使い捨てのリポジトリに置き、途中で切れた JSON の exec の記録を読ませて `exec run --job` を流した。agent は記録を実際に読んで止まる fixture で、実際の AI Agent は起動していない。どの止まり方でも報告は作られなかった。

| 止まり方                                                       | job run の状態                   | 記録を直した後の同じ週の再実行       |
| -------------------------------------------------------------- | -------------------------------- | ------------------------------------ |
| 単一 agent が終了コード 1 で終わる                             | `failed`（理由は記録に残らない） | 2 回目の attempt で報告を作る        |
| 単一 agent が終了コード 0 で終わり、result が未記入            | `failed`                         | 2 回目の attempt で報告を作る        |
| 単一 agent が result に理由を書き、終了コード 0 で終わる       | `noop`（端末側だけ）             | 「作成済み」として扱われ、作られない |
| executor が `completion_status` を `incomplete` として報告する | `failed`（理由も残る）           | 2 回目の attempt で報告を作る        |
| executor が `completion_status` を `complete` として報告する   | `noop`（端末側だけ）             | 「作成済み」として扱われ、作られない |

- 今の定義では、失敗として残ることは保証されない。plan は result の記入を必須としているため、agent が理由を result に書いて正常終了すると `noop` になる。
- `noop` は終了コード 0 で、リポジトリに記録が残らない。週報が欠けたことに気づけず、直した後の再実行も効かない。
- 統合前の review（[[prj-0001:pjr-3w9e-weekly-report-review-before-merge]]）を宣言しても、`noop` は review の前に終わるため検出できない。

### 5.2. Job の定義の直し方の案

`docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml` の `task` を次のように変える。適用していない。

```yaml
task:
  mode: edit
  owner: PM
  agent:
    executor: sonnet-executor
    reporter: gemma26-reporter
  description: |
    {{inputs.period}} のSchedule完了実績、registerの状態変化、課題、翌週予定を確認し、
    reporting/progress-reports配下へ期間で一意な週報を作成する。
    元にする記録（execの状態記録、Scheduleの定義、登録簿の個票と状態変化）に読めないものが
    あれば、週報を作らず、推測で補わずに停止する。その場合は executor の報告の
    completion_status を必ず incomplete とし、読めなかった記録のパスを final_message と
    handoff に書く。complete として報告しない。前回の週報が無いことは停止の理由にしない。
  targets:
    - pr-progress-report
```

- executor と reporter の両方を指名すると pipeline で動き、`incomplete` の報告が `failed` と理由の記録になる。終了コードを選べない agent でも失敗として残せるのは、この経路だけである。
- _ASSUMPTION_: 指名する agent は exec-defaults の medium の割り当てに合わせた。適用する人が選び直してよい。
- 指名が無い今の定義は、2026-12-26 の dry-run で翻訳専用の `gemma26-translator` を選んだ。週報に向かないため、指名はこの点でも要る。

### 5.3. 残ること

- 案の適用: 保護された設定なので、利用者の承認を得て行う。[[prj-0001:pjr-3tmc-weekly-report-enable-routine]] で定期起動を有効にする前に済ませる。
- 実際の AI Agent が指示どおり `incomplete` と報告するかは未確認。適用した後、壊れた記録を置いた使い捨てのリポジトリで人が 1 回流して確かめる。
- agent が指示に反して `complete` と報告すれば、案の適用後も `noop` になる。同じ週を作り直す手段の要否は [[prj-0001:pjr-68y6-weekly-report-regenerate-succeeded]] で決めるため、`noop` の週も対象に含めて検討する。

### 5.4. 変更したファイル

- `cli:tests/src/exec/job-unreadable-records.integration.test.ts`: 上の表の 5 通りを確かめる結合テストを足した。
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`: 「記録欠落時の停止」と、それを参照する記述を結果に合わせた。
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 検証先の表にテストを足した。

## 6. 関連ドキュメント

- [[bds-progress-report]]
- [[sysd-job-execution]]
- [[prj-0001:pjr-3tmc-weekly-report-enable-routine]]
- [[prj-0001:pjr-3w9e-weekly-report-review-before-merge]]
- [[prj-0001:pjr-68y6-weekly-report-regenerate-succeeded]]
