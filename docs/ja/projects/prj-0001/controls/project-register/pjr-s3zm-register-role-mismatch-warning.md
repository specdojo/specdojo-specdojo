---
specdojo:
  id: prj-0001:pjr-s3zm-register-role-mismatch-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T23:18:19Z"
  due_on: "2026-12-31"
  derived_from:
    - prj-0002:PJR-BQAT
---

# PJR-S3ZM register の決定の記帳で、--by の人が担当のロールを持たないときに警告する

## 1. 概要

PO が担当の question・decision を、PO のロールを持たない人の --by で close できてしまう。--by は自己申告なので止めるのではなく警告にし、意図したときだけ明示の指定で警告を消せるようにする

## 2. 入力

- 2026-12-23、prj-0002 で collab-a（ロール BA・DEV・UX）を試しに使ったとき、owner が PO の question（prj-0002:PJR-BQAT）を --by collab-a で close する dry-run がエラーにも警告にもならなかった。実際の close は --by indie で行った
- 経緯: prj-0001:PJR-3K1X は --by を名簿と予約名に限ったが、ロールの照合は範囲に入れていない。prj-0001:PJR-ER6J で indie は exec の着手と再開ではロールとアクターを照合しないと決めた。prj-0001:PJR-36QG は「--by は自己申告で、決定者は PO といった権限を仕組みとしては強制していない」とチームでの不足に挙げている
- 利用者（indie）との会話で、止めるのではなく警告にする方向とした。--by は自己申告で別の nickname を打てば通るため、権限の担保は複数人の運用の develop の保護と Pull Request のレビューに任せ、CLI はうっかりの記帳を防ぐ役にとどめる
- 考慮すること: owner にはロールのほか人や agent の名前も書ける。PO から委任を受けて決める運用もありうる。警告の対象の遷移（close・decided など）と type の範囲、警告を消す指定の名前は受け取った側で決める
- 仕分け（2026-12-23、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 受け入れる。うっかりの記帳を防げる。担当は DEV、期限は 12/31（2026-12-23 に indie が決めた）

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
