---
specdojo:
  id: prj-0001:xer-pjr-9kdz-20270101t135411z-292022a0
  type: exec-result
  task_id: PJR-9KDZ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9KDZ/20270101T135411Z-292022a0/plan.md
  started_at: "2027-01-01T13:54:44.771Z"
  completed_at: "2027-01-01T14:05:02.249Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- `init` と `config scaffold --provider` で、選んだ provider の通常の executor か reporter の定義が名簿に足りないとき、画面に知らせるようにした。示すのは、足りない定義、難易度ごとの割り当て（`routing`）に入れていないこと、直し方である。最初に選んだ provider がこれに当たる場合は、実行の案内を出さない理由も示す。
- 処理は今までどおり止めず、書き出すファイルの中身を決める処理も変えていない。日本語と英語の文、結合テスト 4 件、`CHANGELOG.md`、個票を更新した。
- 親の検証の `npm run test:integration`（cli、関連テストのみ）は失敗した。テストは 782 件中 781 件が成功し、1 件が失敗した。テストファイルは 72 件中 71 件が成功した。失敗箇所は `tests/src/init/init-exec-settings.integration.test.ts` の 241 行目である。英語の文（`claude was left out of the assignments` で始まる文）を期待していたが、ログに出ている画面の出力は日本語だった。
- cli の `lint:ts`（エラー 0 件、警告 68 件）、`typecheck`、`test:unit`（関連テストのみ）、`validate:schema` と、変更分の Markdown・frontmatter の検査は成功した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: `[Unreleased]` に、今回の表示の追加を記載した。
- `cli:src/init/exec-settings.ts`: 通常の executor か reporter の定義が足りず、`routing` から外した provider を、画面に知らせられるようにした。書き出すファイルの中身を決める処理は変えていない。
- `cli:src/init/init.ts`: 足りない定義、割り当てに入れていないこと、直し方を標準出力に示すようにした。最初に選んだ provider が当たる場合は、実行の案内を出さない理由も示す。
- `cli:src/init/messages/en.ts`: 定義が足りない provider の知らせと直し方の、英語の文を追加した。
- `cli:src/init/messages/ja.ts`: 定義が足りない provider の知らせと直し方の、日本語の文を追加した。
- `cli:tests/src/init/init-exec-settings.integration.test.ts`: 結合テストを 4 件追加した。対象は、複数の provider の 1 つが足りない場合、後から足す場合（日本語）、最初の provider が足りない場合、定義がそろっている場合である。親の検証では、このファイルで 1 件の失敗が出ている。

## 3. 申し送り

- `cli:test-integration` の失敗は未解消である。`tests/src/init/init-exec-settings.integration.test.ts` の 241 行目で、期待する文の言語と実際の出力の言語が合っているかを確かめて直し、結合テストを再実行する必要がある。
- 個票の対応結果は残課題を「なし」としているが、親の検証の失敗は反映されていない。直した後に個票の記載も確かめる。
- 仕様の `bps-init-optional` の `E-01` と `bac-init` の `C-17` には、この動きがすでに書かれていたため、変えていない。
- すでに実行の設定がある場合と `config scaffold --provider` では、既存の割り当てを変えていないことを画面に示す。選択済みの provider では `init` を流し直しても `routing` は補われないため、直し方には `routing` への記入も含めた。
- 足した結合テスト 4 件（cli:tests/src/init/init-exec-settings.integration.test.ts）は executor では実行していない。親の検証 cli:test-integration の結果で確かめる。
- 削除のコマンドが許可されなかったため、作業用のファイル tmp/edit-9kdz.mjs と cli:tmp/check-9kdz.mts が残っている。中身は空の export だけで、git の管理外。worktree の片付けで消える。

## 4. 進め方

足りない定義があっても処理は止めず、書き出す内容も変えずに、足りないことと直し方を画面に示す方針にした。`init` を流し直しても選択済みの provider の `routing` は補われないため、直し方には、名簿への定義の追加に加えて `routing` への記入まで含めた。
