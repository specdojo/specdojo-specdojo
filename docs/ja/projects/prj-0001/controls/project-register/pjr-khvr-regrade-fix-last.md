---
specdojo:
  id: prj-0001:pjr-khvr-regrade-fix-last
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T02:45:15Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: kata
---

# PJR-KHVR 最後の採点で残った、移行テスト計画の完成例とシステム設計索引の食い違いを直す

## 1. 概要

切替の判定に権限の確認を足したことに移行テスト計画の完成例を合わせ、システム設計索引の生成コマンドと権限の正本の場所を直す

## 2. 入力

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。PJR-TZA8 の直しはこれで終わりとし、残る指摘は一覧にする
- `mtp-sample` F007（83 点）: 業務シナリオに、GO3 と `mip-index-sample` の最低条件にある権限の確認と、両アカウントでの記録が無い
- `pm-communication-plan-rulebook` F002（89 点）: 同じ決まりを 3 か所で言い直している
- `sysd-index` F005・F010・F013（80 点）: Claude の権限の正本 `.specdojo/claude/` が一覧に無い。プロジェクトの生成物のコマンドが `npx tsx src/specdojo.ts` で、`src/` の無いプロジェクトのリポジトリでは動かず、`cli` のリポジトリの設定は `projects` が空のため入力が無い

## 3. 完了条件

- `mtp-sample` の検証観点と合否基準に、`cop-index-sample` の GO3・`mip-index-sample` の最低条件・`otp-index-sample` の検証と同じ動作確認（店主代表と家族利用者代表の各アカウントでの現金販売・つけ販売の記録と取り消し、家族利用者代表のアカウントでの売価の変更の拒否）がある。所要時間の合否基準と合う。
- `pm-communication-plan-rulebook` で、ステークホルダー ID と採用済みの Role code で書く決まりが 1 か所にまとまり、ほかはそこを参照するか、固有の内容だけになっている。決まりの内容は変わらない。
- `sysd-index` の SSOT 一覧に、Claude の権限の正本の置き場（利用リポジトリの `.specdojo/claude/`）がある。[[sysd-claude-agent-settings]] の説明と合う。
- `sysd-index` の自動生成物の表と「一括生成」のコマンドが、入力のあるリポジトリで実際に動くものになっている。プロジェクトの生成物（カタログ・Schedule・登録簿・実行状態・ダッシュボード）は、プロジェクトのリポジトリで流すコマンドを書く。書いたコマンドの名前とオプションは `--help` で確かめ、書き込みを伴うものを共有の作業ツリーで流さない。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 文書の `status`・実装・保護された設定・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」の小節に、書くことがあれば区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 前回の直し: [[prj-0001:pjr-7d61-regrade-fix-round2]]
- 前回の直し: [[prj-0001:pjr-w03w-regrade-fix-round3]]
