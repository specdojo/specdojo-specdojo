---
specdojo:
  id: prj-0001:pjr-nfek-release-v0-19-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: indie
  registered_at: "2026-12-22T15:03:55Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-23T12:17:19Z"
  conclusion: specdojo 0.19.2・docs-lint 0.8.0・docs-site 0.12.2 を公開した。
---

# PJR-NFEK 0.19.2 をリリースする

## 1. 概要

specdojo 0.19.2・@specdojo/docs-lint 0.8.0・@specdojo/docs-site 0.12.2 を公開する。準備はオーケストレーター、publish.mjs の実行と npm の 2FA は indie が行う

## 2. 入力

- 2026-12-22 に indie がリリースの準備と todo の起票を承認した
- 英語化（feature/v0.20.0-i18n）は 0.20.0 に回し、0.19.2 には入れない

## 3. 完了条件

- 0.19.1 の公開の後に cli の develop へ入った項目のうち、利用者に影響するものが `cli:CHANGELOG.md` の `## [0.19.2]` の節にすべてあり、`## [Unreleased]` は空である。載せない項目と理由を対応結果に書いている。
- `package.json` の版が specdojo 0.19.2・`@specdojo/docs-lint` 0.8.0・`@specdojo/docs-site` 0.12.2 である。
- リリースの内容で `npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が成功している。
- `npm pack` の tarball を空のリポジトリに入れ、`init`・`register add`・`exec run --register` が成功している。WSL の導入確認は、行うか省くかを indie が決め、対応結果に書いている。
- cli の develop が、範囲を示した承認のもとで push され、CI が通っている。
- indie が `node tools/release/publish.mjs` を流し、1 つのコマンドで公開まで進んだか（PJR-C4KY の作業 4）を対応結果に書いている。
- 公開の後に、npm の `latest`・provenance・GitHub Pages の deploy を確かめ、npm から入れた 0.19.2 で `init` が通っている。
- 後続の todo（specdojo-specdojo の `specdojo`・`@specdojo/docs-lint`・`@specdojo/docs-site` を上げる）を起票している。

## 4. 作業内容

| No  | 作業                                  | 担当               | 状態 | メモ                                       |
| --- | ------------------------------------- | ------------------ | ---- | ------------------------------------------ |
| 1   | CHANGELOG・版の更新・検査・導入の確認 | オーケストレーター | done | WSL の導入確認は行っていない               |
| 2   | publish.mjs での公開と npm の承認     | indie              | done | specdojo の承認だけ npmjs.com で行った     |
| 3   | 公開の後の確かめと後続の起票          | オーケストレーター | done | 後続は PJR-Y9HF、承認のやり直しは PJR-RTPW |

## 5. 対応結果

準備の結果（2026-12-23 時点、オーケストレーター）:

- CHANGELOG: 0.19.1 の後の develop の commit にある項目をすべて突き合わせた。載せていないのは、利用者に届かないもの（製品の内部の文書の PJR-32DA・47V3・6Q8Z・DKTV・F5YD・H8HW・PJHR・R92J・TFJE・VC91・Y7DE、テストの PJR-1KTS、公開の道具の PJR-C4KY）である。
- 検査: `check:release` は 1 回目に PJR-3WFM の書き方が原因で 1 件落ち、直した後に静的な検査 10 種とテスト 7,750 件が通った。`npm audit --omit=dev --audit-level=high` も通った。
- 導入の確認: 空のリポジトリで `init`・`init --exec`・`register add`・`exec run --register`（claude）が通った。docs-lint 0.8.0 の `MD063`、modeline の移行の対象、きぬやの sample 17 件も確かめた。docs-lint を入れると、`npm audit` に依存先の `glob` の中程度の指摘が出る（直した版はまだ無い）。
- 取り込み: cli の develop の e412c65。

公開の結果（2026-12-23、オーケストレーター）:

- 公開: indie が `node tools/release/publish.mjs` を流し、specdojo 0.19.2・`@specdojo/docs-lint` 0.8.0・`@specdojo/docs-site` 0.12.2 を公開した。main への取り込みは 24aaf4a。
- 1 つのコマンドで進んだか: 途中で 2 回、手当てが要った。1 回目は、main への PR の必須の検査のうち Onboarding（macOS）の job が取り消されていて止まり、job を流し直してから再開した。2 回目は、specdojo の承認が E409（npm の自動の確認が終わっていない）で失敗し、スクリプトが承認をやり直さないため、indie が npmjs.com で承認した。やり直しは PJR-RTPW で直す。
- 公開の後の確かめ: npm の `latest` は 3 つとも新しい版で、provenance が付いている。GitHub Pages の deploy は成功し、サイトは 200 を返す。main の CI は通った。npm から入れた 0.19.2 で `init` と `doctor` が通り、`npm audit signatures` も通った。
- WSL の導入確認: 行っていない。省くかどうかの indie の判断も記録に無い（0.19.0 と 0.19.1 は indie が省くと決めた）。
- 後続: 版上げは PJR-Y9HF で起票した。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
