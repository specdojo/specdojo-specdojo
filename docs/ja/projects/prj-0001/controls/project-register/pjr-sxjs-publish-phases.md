---
specdojo:
  id: prj-0001:pjr-sxjs-publish-phases
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T11:18:27Z"
---

# PJR-SXJS publish.mjs を main への取り込みまでと公開に区切れるようにする

## 1. 概要

リリースの公開スクリプトに --phase merge / publish を足し、main の検査が通ってからタグを打つようにする

## 2. 入力

- スクリプトは 1 本のままとし、段を選べるようにする（indie、2026-12-24）
- 0.20.0 の公開が終わってから着手する
- 今は、main への取り込みの後に main の検査を見ずにタグを打つ

## 3. 完了条件

対象は `cli:tools/release/publish.mjs` とそのテスト（`cli:tests/tools/release-publish.test.ts`）。

- `--phase merge` は、事前確認から PR の作成・検査の待機・`main` への取り込みまで進め、取り込んだ commit の `main` の検査が通ったことを確かめて終わる。タグは打たない。終わりに、後半のコマンドを表示する。
- `--phase publish` は、PR が取り込み済みであることを確かめ、タグの push から公開後の確かめまで進める。取り込み済みでなければ、前半のコマンドを示して止まる。`--body` は要らない。
- `--phase` が無いときは、今と同じく最後まで続けて進む。
- どの流し方でも、取り込んだ commit の `main` の検査が終わるまで待ち、失敗・取り消しがあればタグを打たずに止まる。止めない扱いの検査は、PR のときと同じにする。`main` の検査が 1 件も見つからないときに、通ったとみなさない。
- 途中で止まった後に同じコマンドを流すと、済んだ段を飛ばして続きから再開できる。すでにタグを打った版の再開も、今と同じに動く。
- 知らない `--phase` の値はエラーにし、使える値を示す。`--help` と `--dry-run` の表示に、選んだ範囲の段だけが出る。
- 上の動きごとにテストがある。GitHub・npm へは接続せず、差し替えた依存で確かめる。
- `cli:CONTRIBUTING.md` に手順があれば合わせる。リリースの手順の skill（`.agents/skills/prj-0001-release/SKILL.md`）は保護されたファイルなので変えず、直す案を対応結果と報告の `handoff` に書く。
- 整形・lint・関係する単体テストが通る。全件のテストは親の検証で確かめる。`CHANGELOG.md` は変えない（配布物に含まれない）。

## 4. 作業内容

| No  | 作業                                         | 担当         | 状態 | メモ                                   |
| --- | -------------------------------------------- | ------------ | ---- | -------------------------------------- |
| 1   | 段を選ぶ指定と、`main` の検査の待機を足す    | DEV          | open | -                                      |
| 2   | テストを足す                                 | DEV          | open | -                                      |
| 3   | `CONTRIBUTING.md` を合わせ、skill の案を書く | DEV          | open | -                                      |
| 4   | skill に反映する                             | orchestrator | open | 保護されたファイル。indie の承認が要る |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
