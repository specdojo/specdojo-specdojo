---
specdojo:
  id: prj-0001:pjr-1qez-register-batch-section-update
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
  registered_at: "2026-12-28T00:36:24Z"
  due_on: null
  completed_at: "2026-12-28T04:12:08Z"
  conclusion: register update で章の置き換え・追記と複数の作業行を 1 回でまとめて更新でき、register close --complete-work で残る作業行を完了にできるようにした
  commit_type: feat
  commit_scope: register
---

# PJR-1QEZ 個票の複数の章と作業内容の表を、1 回の commit で更新できるようにする

## 1. 概要

章ごと・行ごとに commit が増えるため、まとめて更新し、close でも表を完了にできるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: 章ごと・表の行ごとに `register update --commit` を打っている。3 行の表を完了にするだけで、登録簿の commit が 3 件増える。PJR-5WRB では、章 1 件と表 3 行で 4 件になった
- `register add` は、`--section` と `--section-file` の組を繰り返せる。`register update` の `--batch` は、複数の項目を扱う

## 3. 完了条件

- `register update` で、複数の章の置き換え・追記と、作業内容の表の複数の行の更新を、1 回のコマンドと 1 件の commit でできる。
- `register close` で、残っている作業内容の行をまとめて完了にできる（案: `--complete-work`）。確かめずに付けることを防ぐため、既定は今までどおり、開いた行があれば止まる。
- 一部の章か行が見つからないときは、何も変えずに止まる。
- 今までのコマンドの書き方が、そのまま動く。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 由来の個票を確認し、使い捨ての Git リポジトリで旧 CLI の制約を再現  |
| 2   | 直してテストを足す                     | DEV  | done | 引数・一括完了を実装し、単体・統合テストを追加。実行確認は 7 組合格 |
| 3   | 対応結果にまとめる                     | DEV  | done | 日英リファレンス・翻訳元ハッシュ・ヘルプを更新し、以下に記録        |

## 5. 対応結果

### 実施内容

- `register update --work-row` を繰り返し・カンマ区切りに対応させた。列の値は指定した全行に適用する。行ごとに違う値が必要な場合は、既存の `--batch` の `work_rows` を使う。
- `--section-file`・`--append`・`--append-file` を混在できるようにした。章名と本文指定をそれぞれの出現順で組にし、章の置き換え、作業行の編集、追記の順で検証・適用して 1 件の event に記録する。書き込みの前に全編集を組み立てる既存処理を使い、途中の章・行が不在なら個票と event を変更しない。
- 案どおり `register close --complete-work` を追加した。確認済みの作業を明示して、メモと既存の完了行を保ちながら残る行を `done` にし、close と同じ event・commit に含める。未記入の目印や不正な表は拒否する。指定を省いたときの検査は維持した。
- 日英のコマンドリファレンス、ヘルプ、英語版の翻訳元ハッシュを更新した。機能名は既存オプションと提案を採用し、別の名前は増やしていない。

### 確認結果

由来の [[prj-0001:pjr-5wrb-kata-confirm-review-nfr|PJR-5WRB]] は作業行が完了していたが、対応結果は未記入だったため、今回の原因分析は実装と実行結果に基づく。

使い捨ての Git リポジトリで、導入済みの旧 CLI と修正後のコマンドを実際に動かした（`node --import tsx tmp/register-batch-smoke.mjs`、作業用ファイルとリポジトリは検証後に削除）。以下の 7 組が合格した。

1. 旧 CLI は置き換えと追記の同時指定を拒否し、`--work-row 1 --work-row 2` では最後の行だけを更新した。
2. 修正後の混在更新の `--dry-run` は個票を変えない。
3. 章の置き換え・文字列とファイルの追記・3 行の更新が 1 件の event にまとまり、既存の本文とメモが残る。
4. 不在の行・章・ファイル、重複の行番号、章名と本文指定の数の不一致の 5 ケースは、個票と event の双方を変えない。
5. 通常の close は理由のない未完了行を拒否し、`--complete-work --dry-run` は個票と event を変えない。
6. 不正な close の状態・日時、作業名や状態セルに残る未記入の目印は、完了行や close の event を書き込まずに拒否する。
7. `--complete-work` は 3 行と項目の状態を 1 件の close event で完了にし、メモを保つ。

単体テストは複数行指定・混在更新・無変更での失敗・英語の表・不正な表・close を追加し、統合テストは通常と同期の両経路で update と close の commit が各 1 件であること、1 項目の YAML で行ごとに異なる値を更新できること、失敗時に commit と全ファイルを変えないことを追加した。ヘルプの変更に合わせて日英の画面スナップショットも再生成した。全件テストと lint は親 runner の検証に委ねる。executor は commit せず、実行確認は commit なしで行った。

対象文書の Markdown 検査と整形を実施した。`npx specdojo catalog validate --project prj-0001` は終了コード 0。製品文書の参照先を見つけられない旨と、一部の sample を rulebook が宣言していない旨の警告が出たため、result にもこの検証上の制約を残す。

### CHANGELOG に書く事項

- 区分: Added（0.23.0）
- 文案: `register update` で章の置き換え・追記と複数の作業行の更新を 1 回のコマンド・commit にまとめられるようにした。`--work-row` は繰り返しとカンマ区切りに対応する。`register close --complete-work` で確認済みの作業行をまとめて完了にできる。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLI コマンドリファレンス（register 系）]]
- [[prj-0001:pjr-5wrb-kata-confirm-review-nfr|PJR-5WRB: 由来の項目]]
