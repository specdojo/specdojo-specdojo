---
specdojo:
  id: prj-0001:pjr-nm1q-completion-owner-mismatch-warning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T06:34:37Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T08:41:05Z"
  conclusion: 担当と合わない完了に警告を出し、人のタスクを agent の名前で完了にするときは理由を必須にした
  derived_from:
    - PJR-Q6GK
  commit_type: feat
  commit_scope: exec
---

# PJR-NM1Q 担当と合わないタスクの完了に警告し、人のタスクの代行には理由を求める

## 1. 概要

担当のロールと合わない完了に警告を出し、人が行うタスクを agent の名前で完了にするときは理由の指定を必須にする

## 2. 入力

- indie の決定（2026-12-26、PJR-Q6GK）: 案 B
- 登録簿の close には、担当のロールと合わない記帳の警告が 0.21.0 で入っている
- 人の確定を orchestrator が記録した例外として PJR-P003 がある

## 3. 完了条件

- 担当のロールと合わない主体がタスクの完了を記録すると警告が出る。記録は止めない。登録簿の close の警告と同じ考え方・言い方でそろえる。
- 人が行うタスクを agent の名前で完了にするとき、理由の指定が無ければ記録せずに止まり、理由の付け方を示す。理由があれば記録でき、event に理由が残る。
- 人がそのタスクを完了にするとき、agent が自分のタスクを完了にするとき、runner が自動で記録するときの動きは変わらない。
- 上の場合分けがテストで確かめられている。
- タスク完了の業務受入条件（BAC-09）と、コマンドリファレンス・関係する仕様・ガイドが、決定のとおりの説明になっている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                        |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `exec complete` は claim の持ち主だけを照合し、ロールと `execution: human` を見ていなかった |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 「対応結果」のとおり                                                                        |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテストと整形を実行。型検査・lint・全件のテストは親の検証に任せる                |

## 5. 対応結果

### 5.1. 実施内容

- 担当のロールと合わない完了: `exec complete` が、`register close` と同じ文の警告を標準エラー出力に出す。記録は止めない。意図した記録では `--allow-owner-mismatch` で警告を出さず、event の `msg` に残す。
- 人が行うタスクの代行: `execution: human` のタスクを agent または予約 actor の名前で完了にするとき、`--msg` の理由が無ければ記録せずに終了コード 1 で止まり、理由の付け方を示す。理由は event の `msg` に残る。
- 変わらない動き: 担当のロールを持つ人の完了、名簿の agent が行う agent のタスクの完了、runner の自動の記録。

### 5.2. 成果物

- 実装: `cli:src/exec/completion-owner.ts`（新規）、`cli:src/exec/core.ts`、`cli:src/exec/commands.ts`、`cli:src/exec/run/mode-shared.ts`、`cli:src/register/owner-mismatch.ts`
- テスト: `cli:tests/src/exec/completion-owner.test.ts`・`cli:tests/src/exec/run/spawn-complete.test.ts`（新規）、`cli:tests/src/shared/command-shape.snapshot.json`
- 文書: 「関連ドキュメント」の影響先。型の文書 3 件は英語版も直し、翻訳元のハッシュを更新した。

### 5.3. 迷った点と選んだ理由

- 理由の指定は、新しいオプションでなく既存の `--msg` にした。event に理由を残す欄が `msg` で、`block` などと同じ付け方になるため。省略時の固定メッセージ `complete task` は、書いて渡しても理由とみなさない。
- 予約 actor（`specdojo-orchestrator` など）も agent の名前に含めた。PJR-P003 の例外がこの名前の記録であるため。
- 名簿の agent が行う agent のタスクはロールを照合しない。prj-0001 の agent はロールを持たず、照合すると自分のタスクの完了のたびに警告が出て、完了条件の「動きは変わらない」に反するため。予約 actor が agent のタスクを完了にするときは、`register close` と同じくロールを持たない主体として警告する。
- 人であっても担当のロールを持たなければ警告する。完了条件の 1 つ目に従った。
- runner の記録は、help に出さない内部用のオプション `--recorded-by-runner` で見分ける。`--by` と同じ自己申告であり、照合は権限の担保ではない。
- BAC-09 は決定（案 B）に合わせて期待結果のケースを足し、確認状況を「確認済み」にした。人が行うタスクの着手（`exec claim`）は決定の範囲に無いため、照合しないままとした。

### 5.4. CHANGELOG に書く事項

- 追加: `exec complete` は、`--by` の主体が担当のロールを名簿で持たないとき、警告を出します。記録は止めません。意図した記録では `--allow-owner-mismatch` を付けると、警告を出さず、event に残します（PJR-NM1Q）。
- 変更: `execution: human` のタスクを agent または予約 actor の名前で `exec complete` するときは、`--msg` の理由が必須になりました。理由が無ければ記録せずに終了コード 1 で止まります（PJR-NM1Q）。

### 5.5. 保護された設定の変更

- なし

### 5.6. 残課題

- なし

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-q6gk-completion-authority-check-policy]]、[[prj-0001:pjr-p003-kata-finalize-by-orchestrator]]
- 影響先: [[bac-task-completion]]、[[stsd-task-execution]]、[[specdojo:command-reference-exec]]、[[specdojo:exec-human-finalize-standard]]、[[specdojo:exec-operation-guide]]
