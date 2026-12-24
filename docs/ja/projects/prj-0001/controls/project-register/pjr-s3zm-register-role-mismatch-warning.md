---
specdojo:
  id: prj-0001:pjr-s3zm-register-role-mismatch-warning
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
  registered_at: "2026-12-22T23:18:19Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T20:28:01Z"
  conclusion: question と decision を decided にする記帳で、--by の主体が担当のロールを持たないときに警告する。記帳は止めない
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                         |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `decided` にする入口は `register close`・`register add --status decided`・`coordinator plan approve` の 3 つ |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 判定は `src/register/owner-mismatch.ts` にまとめた                                                           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` は統合の後にオーケストレーターが確かめる                                |

## 5. 対応結果

### 5.1. 実施内容

- `question`・`decision` を `decided` にする記帳で、担当がロールで、`--by` の主体が名簿でそのロールを持たないとき、標準エラー出力に `WARN:` を出すようにした。記帳は止めず、終了コードも変えない。`--dry-run` でも同じ警告を出す。
- 警告には、項目の ID、担当のロール、主体が持つロール、警告を消す指定が入る。文は `output_locale` に従い日本語と英語で出す。
- 警告を消す指定 `--allow-owner-mismatch` を `register add`・`register close`・`coordinator plan approve` に足した。
- 名簿は記帳先の作業場所と project から読む。別の project への起票と、同期を有効にした project での記帳をテストで確かめた。
- 別のリポジトリの project への起票では、相手の版が `--allow-owner-mismatch` を知らなければ、その旨を警告し、指定を外して起票を続ける。
- コマンドリファレンス（register・orchestrator）の日本語版と英語版に、警告の条件、消し方、権限を担保する仕組みではないことを書いた。

### 5.2. 決めたことと理由

| 決めること                         | 決めた内容                               | 理由                                                                                      |
| ---------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| 指定の名前                         | `--allow-owner-mismatch`                 | `exec` の claim に、担当の食い違いを許す同じ名前のオプションがある                        |
| 指定したことの記録                 | event の理由の末尾に残す                 | 委任などの意図した記帳を後から見分けられる。食い違いが無いのに付けたときは残さない        |
| `--by` が agent のとき             | 対象にする                               | 人の決定を agent の名前で記帳するうっかりも防ぐ。ロールを持つ agent には警告しない        |
| `--by` が予約名のとき              | 対象にし、ロールを持たない主体として扱う | 決定は本人の nickname で記帳する決まりのため。`coordinator-orchestrator` の拒否は変えない |
| `rejected`・`deferred` への遷移    | 対象にしない                             | 決定の内容を確定する記帳ではなく、担当でない人が整理で行うことがある                      |
| ほかの種類の項目                   | 対象にしない                             | 作業の完了は担当以外も記帳するため、警告が増えて見落とされる                              |
| agent だけが持つロールが担当のとき | 名簿に無いロールと同じ扱いで、照合しない | 決められる人が名簿におらず、どの人の記帳でも警告になる                                    |

### 5.3. 検証

- 判定を無効にした状態で追加したテストを流し、警告と記録を確かめる 13 件が落ち、判定を戻すと通ることを確かめた（単体 10 件、結合 3 件）。警告しない場合のテストは、判定が無くても通る。別のリポジトリへ指定を渡すテストは、この直す前の確かめに含めていない。
- 関係するテスト 5 ファイル（単体 2、結合 3）の 96 件が通った。
- `index stale-translations` は古い翻訳 0 件。

### 5.4. CHANGELOG に書く事項

- 追加: `register close`・`register add --status decided`・`coordinator plan approve` は、`question`・`decision` を `decided` にする `--by` の主体が担当のロールを名簿で持たないとき、警告を出します。記帳は止めません。意図した記帳では `--allow-owner-mismatch` を付けると、警告を出さず、event の理由に残します（PJR-S3ZM）。

### 5.5. 残課題

- なし。保護された設定の変更は要らない。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[prj-0001:pjr-3k1x-register-actor-roster-validation]]: `--by` を名簿と予約名に限った項目
