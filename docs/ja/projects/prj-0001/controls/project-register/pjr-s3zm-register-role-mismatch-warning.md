---
specdojo:
  id: prj-0001:pjr-s3zm-register-role-mismatch-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T23:18:19Z"
  due_on: "2026-12-31"
  block_reason: executor rate limit reached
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

- `question` と `decision` を `decided` にする記帳で、担当（`owner`）がロールのとき、`--by` の人がそのロールを名簿で持っていなければ、警告を標準エラーに出す。記帳は止めず、終了コードも変えない。
- 警告には、項目の ID、担当のロール、`--by` の人が持つロール、意図した記帳のときに警告を消す指定が書いてある。`--dry-run` でも同じ警告が出る。
- 警告を消す明示の指定がある。名前は既存のオプションの形に合わせて決める。指定したことは、後から分かるようにイベントの理由などの記録に残るかを決め、理由とともに対応結果に書く。
- 警告しない場合をテストで確かめている: 担当が人や agent の名前のとき、担当が未定（`_TODO_`・`-`）のとき、名簿に無いロールのとき、`--by` を書かないとき、名簿が無い project、ロールを持つ人が記帳したとき。
- `--by` が agent や予約名（`specdojo-orchestrator` など）のときと、`rejected`・`deferred` への遷移、ほかの種類の項目を対象にするかは、うっかりの記帳を防ぐ目的に照らして executor が決め、理由を対応結果に書く。既に別の規則で断っている組み合わせは変えない。
- 別の project へ起票するときと、同期を有効にした project での記帳でも、名簿は記帳先の project のものを使う。
- 権限を担保する仕組みではないこと（`--by` は自己申告で、担保は複数人の運用の保護と Pull Request に任せる）と、警告の消し方が、登録簿のコマンドリファレンスに書いてある。警告の文は日本語と英語がある。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
