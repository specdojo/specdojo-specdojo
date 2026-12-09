---
specdojo:
  id: prj-0002:pjr-479c-moved-to-specdojo-specdojo
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: handoff
  item_status: done
  priority: high
  registered_at: "2026-12-09T13:32:11Z"
  completed_at: "2026-12-09T13:47:52Z"
  derived_from:
    - prj-0001:PJR-S3PZ
---

# PJR-479C prj-0002 を specdojo-specdojo へ移した後の引き継ぎ

## 1. 引き継ぎ元と先

2026-12-09 に prj-0002 を旧リポジトリから specdojo-specdojo の project/prj-0002/develop へ移した。移した中身・変えた設定・prj-0002 の側で確かめて進めることを引き継ぐ

## 2. 入力

- 利用者の判断（2026-12-09）: prj-0002 を今 specdojo-specdojo へ加え、これからは git flow で管理する。移動は prj-0001 のオーケストレーターが PJR-S3PZ の作業 13 として行い、prj-0002 の項目の状態遷移や exec run はしない
- 移した中身: 旧リポジトリ specdojo/specdojo の project/prj-0002/develop（d49fd2d7c9）の docs/ja/projects/prj-0002/ 404 ファイルを、中身を変えずに置いた（a49d5800。パスと blob の組が元と一致）。旧リポジトリの project/prj-0002/develop は凍結し、手元の旧 worktree は ../specdojo-prj-0002-old-repo に残した
- 設定（90e66a5f）: `current_project` を prj-0002、`integration_branch` を project/prj-0002/develop、`external_projects` の prj-0001 を ../specdojo-specdojo にした。共有の exec-defaults の cli・vscode 向けの親の検証のうち 10 件を `parent_validations_exclude` で外した。cli の test-integration・typecheck・test-unit は `commit_hook_skips` が参照するため外せず、パスが cli だけのため prj-0002 の変更では飛ばされる（変更の一覧が上限で切れたときは流れて止まる恐れがある）
- 記録の移行（0c414fa8）: migrate-records で run のディレクトリ名 16 件を 0.15 の形にした。移し直しの dry-run は全段 0 件、exec validate --records-only は通る。PJR-G4QN の result 1 件（plan が無い）は execution/exec/results に残り、doctor の records-migration-0-15 のお知らせが出続ける。扱い（消すか残すか）は prj-0002 で決める
- prj-0002 の側で確かめて進めること: (1) PJR-B3W9 は待っていた prj-0001 の PJR-P14M が done で、`parent_validations_exclude` の一部は移動で書いたため、indie の承認の範囲と合うかを確かめて再開する (2) 旧リポジトリの手元にだけある feature/prj-0002/register-sync（dd126f1c33、登録簿の同期を有効にする）を、使うなら新しいリポジトリで作り直す (3) prj-0002 の運用メモに、git flow の進め方（project リポジトリは feature/prj-0002/`<topic>`、specdojo-lp・specdojo-assets は feature/`<topic>`、確かめて統合ブランチへ --no-ff）と新しい置き場を書く
- 文書サイト: specdojo-cli の deploy.yml は、開発中の版で specdojo-specdojo の project/prj-0002/develop から prj-0002 の文書を重ねる（cli 3e1af1a、未 push）。ruleset block-deletion-and-force-push（`project/prj-*/develop`）が project/prj-0002/develop にも効く

## 3. 有効な承認の範囲

_TODO_: 夜の間に close してよい条件、使わない agent など、引き継ぎ先が従う承認の範囲を記載する。長く効くものは playbook や個票の入力へ移す。ない場合は `-` とする。

## 4. 進行中

_TODO_: 流している列・run、review・waiting の項目を、登録簿と `exec status` から組み立てて記載する。ない場合は `-` とする。

## 5. 判断待ち

_TODO_: 利用者の返事を待っている `question` や項目への参照だけを記載する。待っていることは `question` として別に起票する。ない場合は `-` とする。

## 6. 注意点

_TODO_: 会話の中で気づいたことを記載する。決まりになるものは playbook へ移す。ない場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
