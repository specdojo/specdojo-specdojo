---
specdojo:
  id: prj-0001:pjr-pfx6-docs-site-tests-windows-paths
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T12:58:26Z"
---

# PJR-PFX6 文書サイトの新しいテスト 4 件が Windows の CI で落ちるのを直す

## 1. 概要

PJR-YJH8 と PJR-SQC0 で足したテストの補助関数が、ファイルの相対パスを Windows の区切りのまま比べるため、develop の Onboarding が失敗した。製品のコードは区切りをそろえている

## 2. 入力

- 確かめた事実: cli の develop `d78ab603` の Onboarding（run 53297046600）の windows-git-bash で 4 件が失敗した。同じ run の macOS の 1 件は、実行機が割り当てられずに始まらなかった

## 3. 完了条件

- 補助関数が、どの OS でも `/` 区切りの相対パスで比べる。製品のコードは変えない。
- 手元の全テストに合格する。
- cli の develop を送った後の Onboarding で、windows-git-bash のジョブが最後まで成功する。

## 4. 作業内容

| No  | 作業                   | 担当                  | 状態 | メモ |
| --- | ---------------------- | --------------------- | ---- | ---- |
| 1   | テストの補助関数を直す | specdojo-orchestrator | open | -    |
| 2   | 送信後の CI で確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
