---
specdojo:
  id: prj-0001:pjr-3y2j-update-devcontainer-jsonc
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-12-20T07:10:09Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T08:11:15Z"
  conclusion: update --files-only がコメント付きの devcontainer.json を JSONC として読んで比べるようにした。0.19.1 に含める。
  derived_from:
    - prj-0002:PJR-MCWT
---

# PJR-3Y2J update --files-only がコメント付きの devcontainer.json を比べられない

## 1. 課題内容

配った写しの確かめで、.devcontainer/devcontainer.json を JSON.parse で読むため、コメント付き（JSONC）の devcontainer.json は比べられずに飛ばされる。

## 2. 入力

- 現象（prj-0002、0.19.0、2026-12-20）: npx specdojo update --files-only --dry-run が『Distributed files that were not compared (review them by hand): .devcontainer/devcontainer.json (devcontainer): Expected double-quoted property name in JSON at position 361 (line 13 column 3)』と出す。prj-0002 の devcontainer.json は prj-0001 の develop と同じ（PJR-QHCK で揃えた）で、コメントを含む。
- 原因の見立て: 0.19.0 の dist/update/generated-drift.js の inferDevcontainerOptions が、既存の devcontainer.json を JSON.parse で読む。VS Code の devcontainer.json はコメントを許すため、手で直した利用者のファイルで起きやすい。
- 直し方の候補（prj-0001 で決める）: JSONC として読む（jsonc-parser など）、または読めないときに理由と手で確かめる方法を今より具体的に示す。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの issue。prj-0001 の devcontainer.json も同じ内容で同じく起きる。受け付けて JSONC として読む方向で直す。担当 DEV・期限 2026-12-24（indie）。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

- 原因: 配った写しの確かめ（`src/update/generated-drift.ts` の devcontainer の推定）が、既存の `.devcontainer/devcontainer.json` を `JSON.parse` で読むため、コメントや末尾のカンマを含む（JSONC の）ファイルを読めず、比べずに飛ばしている。
- 対応策: devcontainer.json を JSONC として読む。cli ですでに使っている `jsonc-parser`（`src/exec/plan-markdownlint.ts` で使用）を使い、コメントと末尾のカンマを許す。依存を足す必要があれば、`package.json` は保護された設定のため、足す案を対応結果に書いて止める。
- 読めないとき（JSONC としても壊れているとき）は、今までどおり比べずに飛ばし、知らせの文に、読めなかった位置と、手で確かめる方法（原本のパスと比べ方）を具体的に示す。
- 完了条件: コメント付き・末尾のカンマ付きの devcontainer.json で `update --files-only --dry-run` が比べられ、「not compared」に出ないことを単体テストで確かめる。壊れたファイルの知らせの文もテストで確かめる。cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通し、`npm test` は親の検証で通す。統合の後に、オーケストレーターが prj-0001 で `update --files-only --dry-run` を流し、devcontainer.json が比べられることを確かめる。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

## 5. 対応結果

CLI の devcontainer 設定の推定を `jsonc-parser` に変更し、コメントと末尾カンマを許可した。不正な JSONC は位置とテンプレートとの手動比較方法を通知する。比較処理と `update --files-only --dry-run` の経路に、JSONC の比較と不正入力の通知文を確認するテストを追加した。テスト・型検査・lint は親 runner が実行する。直接依存の追加は承認済みで、オーケストレーターが別ブランチで `package.json` と lockfile を更新する。統合後の prj-0001 での dry-run 確認もオーケストレーターが行う。

### CHANGELOG に書く事項

- Fixed: `update --files-only` でコメントや末尾カンマを含む devcontainer.json を比較できるようにする。

オーケストレーターの確かめ（2026-12-20）: jsonc-parser を cli の直接の依存に足し（indie の承認、feature/prj-0001/add-jsonc-parser）、この項目の直しを cli の develop に --no-ff で取り込んで dist を作り直した。prj-0001 で update --files-only --dry-run を流すと、コメント付きの .devcontainer/devcontainer.json が not compared に出ず、原本との比較の一覧に出るようになった（同時に post-create.sh も比べられるようになり、どちらも原本と違うと出た。prj-0001 の devcontainer を原本にそろえるか残すかは別に扱う）。親の検証（typecheck・unit）は 3 回目で通った。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
