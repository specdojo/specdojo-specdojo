---
specdojo:
  id: prj-0001:pjr-khvr-regrade-fix-last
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
  registered_at: "2026-12-25T02:45:15Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T02:56:30Z"
  conclusion: 移行テスト計画の完成例に権限の確認を加え、システム設計索引の生成コマンドと権限の正本の場所を直した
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                           |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 3 件とも指摘は当たっていた                                                     |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `cli` の日本語 3 ファイルと英訳 2 ファイルを直した。実装とテストは変えていない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲の整形・lint と、古い翻訳 0 件を確かめた                             |

## 5. 対応結果

### 5.1. 実施内容

パスは `cli` のリポジトリのもの。`sysd-index` に英訳はない。

- `docs/{ja,en}/specdojo/samples/mtp-sample.md`
  - 業務シナリオの現金販売とつけ販売を両代表の各アカウントで行う形にし、家族利用者代表のアカウントでの売価の変更の拒否を加えた。合否基準もそろえた。
  - リハーサル用の保存先でのアカウントの発行・権限の設定と、終了時の消去を加えた。
  - 所要時間の測定と合否基準（150 分以内）に、アカウントの発行と権限の設定、業務シナリオのすべてを含めた。
  - 権限の違いが出たときの扱い（設定を直し、業務シナリオだけをやり直す）を加えた。条件付き GO には業務シナリオの合格も求めるようにした。
- `docs/{ja,en}/specdojo/rulebooks/pm-communication-plan-rulebook.md`: ID と Role code で書く決まりを「ファイル命名・ID規則」にまとめ、本文要件と記述ガイドの言い直しを消した。
- `docs/ja/product/040-system-design/sysd-index.md`
  - SSOT 一覧・パスの基準・変更の入口に、利用リポジトリの `.specdojo/claude/` を加えた。
  - 自動生成物の表に「実行場所」の列を加え、プロジェクトの生成物は `npx specdojo` のコマンドにした。一括生成は、プロジェクトのリポジトリと CLI のリポジトリに分けて書いた。

### 5.2. 判断の理由

- 所要時間の上限は 150 分のまま変えていない。`cop-index-sample` の 9:00 から動作確認の締め切りまでの枠で、アカウントの発行もこの中で行うため。
- 条件付き GO に業務シナリオの合格を加えたのは、`mip-index-sample` の GO/NO-GO の最低条件に当たり、前日の読み合わせでは権限の直しを確かめられないため。
- 個別の生成は `build --only` で書いた。`catalog build` などは、ヘルプで内部の互換用とされているため。

### 5.3. 検証結果

- 変えたファイルの prettier と markdownlint: 通過。
- `index stale-translations --strict`（`cli`）: 467 件のうち古い翻訳 0 件。
- 生成コマンドの名前とオプション: `--help` で確かめた。`build --dry-run` で、プロジェクトのリポジトリは 6 段、CLI のリポジトリは 2 段（YAML 表示用ページと文書索引）が選ばれることを確かめた。書き込みを伴う生成は流していない。
- `exec run --dry-run`: 起動コマンドに `--settings .specdojo/claude/settings.edit.json` が表示されることを、登録簿の項目で確かめた。
- 全件のテスト（親の検証）、`docs:build` と採点（統合の後）はここでは流していない。

### 5.4. CHANGELOG に書く事項

- 変更（Changed）: 移行テスト計画の完成例に、両代表のアカウントでの記録と権限の確認を加えた。コミュニケーション計画の rulebook で、ステークホルダー ID と Role code で書く決まりを 1 か所にまとめた（決まりの内容は同じ）。

`sysd-index` は SpecDojo 自身の product 文書で、CHANGELOG に書く事項はない。

### 5.5. 残課題

- 統合の後に、オーケストレーターが `docs:build` と採点で確かめる。

## 6. 関連ドキュメント

- 前回の直し: [[prj-0001:pjr-7d61-regrade-fix-round2]]
- 前回の直し: [[prj-0001:pjr-w03w-regrade-fix-round3]]
