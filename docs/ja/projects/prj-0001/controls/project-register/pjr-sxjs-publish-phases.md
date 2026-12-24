---
specdojo:
  id: prj-0001:pjr-sxjs-publish-phases
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T11:18:27Z"
  completed_at: "2026-12-24T12:24:45Z"
  conclusion: 公開スクリプトを --phase merge と --phase publish に区切れるようにし、main の検査が通るまでタグを打たないようにした。手順の skill も合わせた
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

| No  | 作業                                         | 担当         | 状態 | メモ                                                                           |
| --- | -------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------ |
| 1   | 段を選ぶ指定と、`main` の検査の待機を足す    | DEV          | done | `cli:tools/release/publish.mjs`                                                |
| 2   | テストを足す                                 | DEV          | done | 実行の結果は親の検証で確かめる                                                 |
| 3   | `CONTRIBUTING.md` を合わせ、skill の案を書く | DEV          | done | 案は対応結果に書いた                                                           |
| 4   | skill に反映する                             | orchestrator | done | indie が 2026-12-24 に承認。公開前の検査を GitHub と同じ条件で流すことも足した |

## 5. 対応結果

### 5.1. 実施内容

- `cli:tools/release/publish.mjs` と型の宣言 `publish.d.mts` に `--phase merge` / `--phase publish` を足した。段は「`main` の検査の確認」が増えて 9 段になり、`merge` は 1〜5、`publish` は 1 と 5〜9 を流す。段の番号は、どの流し方でも同じにした。
- `main` の検査は、取り込んだ commit の `main` への push で動いた workflow を `gh run list` で、その job を `gh run view --json jobs` で読む。止めない扱いの判定は、PR のときと同じ関数を使う。
- 後の job がまだ登録されていないときは待ち、job に出ない失敗（起動の失敗など）は失敗として扱う。
- 検査が無い、または止めない扱いの検査しか無いときは、登録を約 1 分待ってから、タグを打たずに止まる。
- 対象のタグがすべて push 済みの再開では、`--phase merge` を除いて `main` の検査を読み直さない。
- `--phase publish` は、PR が取り込み済みでなければ、`--dry-run` でも前半のコマンドを示して止まる。
- テストは `cli:tests/tools/release-publish.test.ts` に足した。`cli:CONTRIBUTING.md` の公開の手順も合わせた。

### 5.2. 確かめ方と残り

- 単体テスト・型検査・lint は親の検証で流す。executor は、規約により同じテストを重ねて流していない。
- 実際の GitHub では流していない。次のリリースで、`--phase publish --dry-run` と本番の順に確かめる。
- `main` の検査として見るのは GitHub Actions の workflow だけである。Actions の外のサービスの検査を足したときは、読む対象に加える必要がある。
- `main` の検査を待つ上限は、PR と同じ約 30 分である。`ci` の job の上限は 40 分のため、長引くと時間切れで止まることがある。同じコマンドで再開できる。

### 5.3. skill の文案

`.agents/skills/prj-0001-release/SKILL.md` は保護されたファイルなので変えていない。直す案は次のとおり。

- 手順 8 の公開スクリプトのコマンド: 「`node tools/release/publish.mjs --version <版> --phase merge --body <PR本文ファイル>` と、その後の `node tools/release/publish.mjs --version <版> --phase publish`（どちらも先に `--dry-run` で確認可）」に置き換える。
- 手順 9 の冒頭（「スクリプトは PR 作成」から「npm の承認の起動までを進める。」までを含む）: 「利用者が `develop` で、端末から `node tools/release/publish.mjs --version <版> --phase merge --body <PR本文ファイル>` を流す。PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・取り込んだ commit の `main` の検査の確認まで進み、タグは打たずに終わる。続けて、表示された `node tools/release/publish.mjs --version <版> --phase publish` を流す。版を上げた package（`@specdojo/update` を含む）の軽量タグ作成と push・公開 workflow の完了待機・npm の承認の起動まで進む。`--phase` を省くと続けて最後まで進む。どの流し方でも、`main` の検査が失敗・取り消し・見つからないときはタグを打たずに止まる。段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる。」に置き換える。「利用者は npm の login」以降は変えない。

### 5.4. CHANGELOG に書く事項

- なし（`tools/release/` と `CONTRIBUTING.md` は配布物に含まれない）。

### オーケストレーターの確かめ（2026-12-24）

- cli の `develop` へ取り込んだ（`a31b5bb`）。関係するテスト 61 件が通った。
- 公開済みの 0.20.0 を相手に、`--phase merge`・`--phase publish`・指定なしの `--dry-run` を実際の GitHub で流し、選んだ段だけが出て、済んだ段が飛ばされることを確かめた。知らない値は、使える値を示して止まった。
- `--phase merge` を本番で流し（PR は取り込み済みなので読み取りだけになる）、`main` の検査を読んで通ったと判定し、タグを打たずに後半のコマンドを示して終わった。
- 段 7〜9 の見出しの空白の抜けを直した。
- タグを打つ前に `main` の検査を待つ動きの本番は、次のリリースで確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c4ky-release-script-update-package]]
- [[prj-0001:pjr-rtpw-release-approval-retry]]
