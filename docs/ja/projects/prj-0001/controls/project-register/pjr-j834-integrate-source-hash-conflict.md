---
specdojo:
  id: prj-0001:pjr-j834-integrate-source-hash-conflict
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
  registered_at: "2026-12-28T06:10:44Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T15:18:06Z"
  conclusion: 翻訳元のハッシュだけの衝突を、両側の訳が原文に合っていたときだけ runner が計算し直して統合を続けるようにした。0.23.0 に入る。
---

# PJR-J834 統合の前に、翻訳元のハッシュだけの衝突を runner が解く

## 1. 概要

同じ文書を直す項目を並べて流すと、英語版の source_hash の 1 行だけが衝突して run が waiting で止まり、毎回手で解いて再開している。

## 2. 入力

- 2026-12-28 に PJR-FF88 と PJR-KCDX が、どちらも `command-reference-exec.md` の英語版の `source_hash` だけの衝突で止まった。本文は自動で合わさっていた
- 今は、作業ブランチへ統合先を取り込み、合わさった日本語版の内容からハッシュを計算し直して commit し、`--resume` している
- 入れる版は 0.23.0

## 3. 完了条件

- プロダクトとプロジェクトの統合で、衝突が翻訳元の版（`source_hash`、`docs/en/translated-from.yaml` の値）の行だけのとき、runner が合わさった原文から計算し直して解き、統合を続ける
- 原文か訳の本文に衝突があるとき、またはほかのファイルに衝突があるときは、今までどおり止まる。止まったときは、解くファイルと再開の方法が示される
- 解いた後の内容を親の検証で確かめてから統合する。両方の版で、訳がそれぞれの原文に合っていたことを確かめてから計算し直し、古い訳を新しいと偽らない
- 自動で解いたことと、対象のファイルが、統合の commit の本文と run の記録に残る
- 場合分けを使い捨てのリポジトリのテストで確かめてある。ガイドとリファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                | 担当 | 状態 | メモ                                                                                           |
| --- | ----------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 翻訳元の版だけの衝突を、合わさった原文から計算し直して解く処理を作る                | DEV  | done | `cli:src/exec/translation-source-conflict.ts`。両側で訳が原文に合っていたときだけ計算し直す    |
| 2   | 統合先の取り込み（再開の前の同期）に組み込む                                        | DEV  | done | `cli:src/exec/repo-integration-sync.ts`。register と schedule の再開の両方に効く               |
| 3   | 統合の直前に解き、親の検証をやり直してから統合へ進める                              | DEV  | done | `cli:src/exec/run/integration-translation-sources.ts`。register と schedule の統合の段から呼ぶ |
| 4   | 解いたファイルを統合の commit の本文と run の記録に残し、止まったときの続け方を示す | DEV  | done | 取り込みの commit・プロダクトの merge commit・プロジェクトの統合の commit、`integrate.log`     |
| 5   | 場合分けを使い捨てのリポジトリのテストに書く                                        | DEV  | done | `cli:tests/src/exec/translation-source-conflict.integration.test.ts`。実行は親の検証で確かめる |
| 6   | ガイドとリファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新する      | DEV  | done | exec worktree 運用ガイド、exec 運用ガイド、CLI コマンドリファレンス（exec）の 3 文書           |

## 5. 対応結果

### 5.1. 実施内容

- 統合先との衝突が翻訳元の版の行だけのとき、runner が統合先を exec branch へ取り込み、合わさった原文の SHA-256 を `source_hash` に、両側の新しいほうの日付を `date` に書いて解くようにした。対象は、訳の frontmatter の `translated_from` と、`docs/<locale>/translated-from.yaml` の各項目である。
- 解くのは、exec branch と統合先のそれぞれで、訳の `source_hash` がその側の原文のハッシュと一致していた場合だけである。どちらかで訳が古い場合、原文か訳の本文に衝突がある場合、ほかのファイルに衝突がある場合は、取り込みを取り消して今までどおり止まる。
- 統合の段では、プロダクトとプロジェクトの worktree を commit した後、統合の事前検査の前に解く。解いた後は親の検証をすべてやり直し、通ったときだけ統合へ進む。失敗したときは統合せずに `waiting`（schedule は `blocked`）へ戻る。親の検証を設定しているのに executor の evidence が無い run では、確かめる手段が無いため解かない。
- 再開の前の統合先の取り込み（`exec run --register ... --resume`、`exec resume`）でも同じ規則で解く。取り込んだ後は、今までどおり親の検証をやり直す。
- 解いた訳のファイルは、exec branch の取り込みの commit、プロダクトの merge commit、プロジェクトの統合の commit の本文と、標準出力の `[integrate]`・`[sync]` 行、run の `integrate.log` に残る。統合の commit の本文は、exec branch の履歴にある取り込みの commit の記録から組み立てるため、再開の前に解いた場合も残る。
- 止まったときの理由に、衝突したファイル、計算し直さなかった訳ごとの原因、統合先を取り込む worktree と続け方を入れた。統合の事前検査が示す衝突の理由にも、同じ続け方を足した。

### 5.2. 成果物

- `cli:src/exec/translation-source-conflict.ts`（新規）: 翻訳元の版の行を伏せて 3 方向で合わせ、版を計算し直す処理と、commit の本文の記録。
- `cli:src/exec/run/integration-translation-sources.ts`（新規）: 統合の直前の解消、親の検証のやり直し、統合の commit に残すファイルの収集。
- `cli:src/exec/repo-integration-sync.ts`、`cli:src/exec/repo-integration.ts`: 取り込みへの組み込みと、衝突で止まったときの続け方。
- `cli:src/exec/run/register-finalize.ts`、`cli:src/exec/run/register-resume.ts`、`cli:src/exec/run/schedule-integrate.ts`、`cli:src/exec/run/schedule-task.ts`: 統合の段と再開からの呼び出し。
- `cli:src/docs/translation-staleness.ts`: 原文のハッシュの計算を関数にして共有した。
- `cli:tests/src/exec/translation-source-conflict.integration.test.ts`（新規）: 使い捨てのリポジトリで、訳の版の計算し直し、一覧の項目の計算し直し、訳の本文の衝突、原文の衝突、ほかのファイルの衝突、古い訳、統合の直前の解消と親の検証の失敗を確かめるテスト。
- 文書: [[specdojo:exec-worktree-guide]] の「自動実行の merge」、[[specdojo:exec-operation-guide]] の「register実行の再開」、[[specdojo:command-reference-exec]] の `exec run`。英語版の同じ箇所を訳し、`translated_from.source_hash` を直した後の日本語版のハッシュへ更新した。

### 5.3. 確かめたこと

- executor の sandbox では、テスト・型検査・lint と、使い捨てのスクリプトの実行ができなかった。新しいテストを含む全件のテストと lint は、親の検証で確かめる。
- 変更した TypeScript と Markdown は Prettier で整形し、英語版 3 文書の `source_hash` が直した後の日本語版の SHA-256 と一致することを確かめた。

### 5.4. CHANGELOG に書く事項

- 追加（0.23.0）: `exec run` と `exec resume` は、統合先との衝突が翻訳元の版（訳の `translated_from.source_hash` と `docs/<locale>/translated-from.yaml` の値）の行だけのとき、統合先を exec branch へ取り込み、合わさった原文から版を計算し直して、親の検証をやり直してから統合する。両側で訳が原文に合っていたときだけ計算し直す。解いたファイルは、統合の commit の本文と `integrate.log` に残る。
- 変更（0.23.0）: 統合の事前検査が衝突で止まるときの理由に、統合先を取り込む worktree と続け方を足した。

### 5.5. 残課題

- 解いた後の親の検証の間に統合先がさらに進み、同じ訳で再び衝突した場合は、統合の事前検査で止まる。`--resume` の取り込みで同じ規則により解ける。
- 解いたファイルを `pipeline-state.json` の項目としては記録していない。schema（`pipeline-state.schema.yaml`）の変更が、古い版の schema で検査する project の検証を落とすためである。記録は commit の本文と `integrate.log` に置いた。
- `cli` の worktree の `tmp/j834-smoke.ts` は、sandbox から削除できなかったため中身を空にして残した（`tmp/` は commit の対象外）。

## 6. 関連ドキュメント

- [[specdojo:exec-worktree-guide]]: 統合の動作と、翻訳元の版だけの衝突を解く条件・記録。
- [[specdojo:exec-operation-guide]]: 再開の前の統合先の取り込み。
- [[specdojo:command-reference-exec]]: `exec run` の統合の説明。
- [[specdojo:translation-standard]]: 翻訳元の版（`translated_from`）の決まり。
