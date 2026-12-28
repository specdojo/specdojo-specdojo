---
specdojo:
  id: prj-0001:pjr-0yv8-git-config-guard-minor-gaps-0230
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
  registered_at: "2026-12-28T21:07:14Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-28T21:38:26Z"
  conclusion: 0.22.4 の再確認で出た細かい抜け 4 件（Windows のホームの決め方・統合先で消した欄・in-place の続け方・記録を commit した後の再開）を直した。0.23.0 に入る。
  derived_from:
    - PJR-NCNG
---

# PJR-0YV8 0.22.4 の再確認で出た、守りと再開の案内の細かい抜け 4 件を直す

## 1. 概要

Windows のホームの決め方、統合先で消した知らない欄、in-place の再開の案内、記録を人が commit した後の再開を直す

## 2. 入力

- 0.23.0 に入れる。指摘の場所と筋道は PJR-NCNG の対応結果の A〜D
- A: `HOME` の無い Windows で、Git for Windows は `HOMEDRIVE` と `HOMEPATH` の指すフォルダを先に使うが、`globalConfigFiles` は `USERPROFILE` だけを見る
- B: 統合先で消した知らない欄が、個票の競合した統合で、古い値のまま残る
- C: in-place の登録簿の run でも、続け方に `--worktree --resume` を出す
- D: `sync` が無効な worktree の run が設定の変化で止まり、人が記録を commit した後に `--resume` で続くかが、確かめられていない

## 3. 完了条件

- A: Git for Windows の決め方の根拠（公式の文書かソース）を示し、同じ順で決める。環境変数を差し替えたテストがある
- B: 統合先が最後に消した欄は、個票からも消える。作業側が後で変えた場合は残す。テストがある
- C: run の形に合う続け方を出す。テストがある
- D: 使い捨てのリポジトリで再開まで通し、通らなければ直すか案内を直す。テストがある
- ガイド（日英、翻訳元のハッシュを含む）が実際の動きと合う
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                  |
| --- | ------------------------------ | ---- | ---- | ----------------------------------------------------- |
| 1   | 4 件を直し、テストと説明を足す | DEV  | done | A〜C は直し、D は再開が通ることを確かめて案内を補った |

## 5. 対応結果

### 5.1. 実施内容

- A: `HOME` の無い Windows のホームを、Git for Windows と同じ順で決めるようにした（`src/shared/git-home.ts`）。`HOMEDRIVE` と `HOMEPATH` をつないだパスが System32 でなく、実在するフォルダならそれを使い、だめなら `USERPROFILE` を使う。
  - 根拠（ソース）: `compat/mingw.c` の `setup_windows_environment()` <https://raw.githubusercontent.com/git-for-windows/git/main/compat/mingw.c>
  - 根拠（公式の文書）: `HOME` の項 <https://git-scm.com/docs/git>
- B: 個票をイベントから組み直すとき、統合先の個票に欄が無く、その欄の最後の記帳が空（`-`・`_TODO_` を含む）なら、作業側の個票からも消すようにした（`src/register/event-merge.ts`）。作業側が後で値を入れた欄は残す。
- C: 続け方を run の形で分けた。worktree の run は `--worktree --resume`、in-place の run は `--in-place` で最初から流し直すコマンドを、指定した実行者と `--register-commit` を付けて出す。in-place では、作業ツリーに残る agent の変更と個票の編集の扱いも続けて出す。
- D: `sync` が無効な worktree の run を設定の変化で止め、人が記録を commit した後、出力された続け方のコマンドで `review` まで進むことを、使い捨てのリポジトリで確かめた。再開の動きの直しは要らなかった。案内には commit してから次を流す順を書いた。
  - agent が個票も編集していた場合も `review` まで進み、編集は残った。
  - in-place で `sync` が有効、かつ個票の編集が残っている場合は、流し直しが未記録の変更で止まった。編集を `register update` で記録し、個票を戻してから流し直す手順を案内とガイドに足し、その手順で `review` まで進むことを確かめた。

### 5.2. 成果物

- 実装: `src/shared/git-home.ts`、`src/exec/agent-git-state.ts`、`src/register/event-merge.ts`、`src/exec/run/` の `refused-git.ts`・`register-core.ts`・`register-state.ts`、`src/exec/messages/` の `ja.ts`・`en.ts`
- テスト: `git-home.test.ts`、`agent-env-and-shared-config.integration.test.ts`、`events-unknown-fields.test.ts`、`register-config-block-record.integration.test.ts`
- 説明（日英）: `exec-operation-guide.md`、`exec-config-guide.md`、`command-reference-register.md`。英語版の翻訳元のハッシュも合わせた。

### 5.3. 確かめたこと

- A〜D は、`tmp/` に置いた使い捨ての再現で確かめた。A は、実行環境の種類を Windows に差し替えた Linux で見た。
- 変えたテストの 4 ファイルと cli の型検査は、再開後の executor が流して合格した。全件のテストと lint は、親の検証で確かめる。
- `npm run validate:history-links` は、このリポジトリの `package.json` に無いため適用外である。

### 5.4. CHANGELOG に書く事項

- 修正: `HOME` の無い Windows で、`HOMEDRIVE` と `HOMEPATH` の指すフォルダの `.gitconfig` の変化を見落としていたのを直した。
- 修正: 統合先で消した知らない欄が、個票の競合した統合で古い値のまま残っていたのを直した。
- 修正: 設定の変化で止まった in-place の登録簿の run に、worktree の run の続け方を出していたのを直した。
- 変更: 記録を commit していないときの案内に、記録を commit してから再開する順を書いた。

### 5.5. 残課題

- Windows の実機では確かめていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ncng-release-0224-second-review]]: 指摘の元
- [[specdojo:exec-operation-guide]]、[[specdojo:exec-config-guide]]、[[specdojo:command-reference-register]]: 直した説明
