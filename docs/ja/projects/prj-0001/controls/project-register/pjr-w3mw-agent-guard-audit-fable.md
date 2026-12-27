---
specdojo:
  id: prj-0001:pjr-w3mw-agent-guard-audit-fable
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T15:43:39Z"
  due_on: null
  block_reason: "no product changes in cli although the plan targets it; executor reported complete; next: specdojo exec run --register PJR-W3MW --worktree --resume --resume-from executor (add --executor-by `<nickname>`…"
  commit_type: docs
---

# PJR-W3MW agent の守りの仕組みの見落としを、Fable で調べる

## 1. 概要

Git・保護された設定・範囲の外の読み取りの守りについて、すり抜けと誤って止める場合を探し、PJR-V4KJ の直し方の案を比べる。直しは含まない。

## 2. 入力

- 由来: 2026-12-28、indie が「Fable を使った方がいいものも流したい」と依頼した
- 対象: executor・reporter が、Git の状態・保護された設定・ほかのリポジトリを変えないように守る仕組み。`cli:src/git/git.ts`、`cli:src/git/agent-read-scope.ts`、`cli:src/exec/agent-git-state.ts`、`cli:src/exec/agent-protected-config.ts`、`cli:src/exec/protection-handoff.ts` と、配布する agent の設定の雛形（`cli:templates/`）
- 前の結果: 2026-12-26 の権限の監査（PJR-E5GJ）、`-C` の読み取りの範囲（PJR-B2PE）、`--` をまたぐ抜け道（PJR-C17R）。直しは cli の `hotfix/0.22.1` に入っている
- hook の誤検知（PJR-V4KJ）: `.git/hooks` の中の lefthook の実行ファイルのパスが、入れ直した場所によって変わるため、比較が変化とみなす。比べ方は indie がまだ決めていない

## 3. 完了条件

- 守りをすり抜けて書き込み・コマンドの起動・範囲の外の読み取りができる道を、Git のオプション・環境変数・設定・リンク・worktree の構造・別のコマンドの組み合わせから探してある。
- 逆に、正しい作業を誤って止める場合も探してある。並べて流した run、hook の入れ直し、道具の版の違いを含める。
- PJR-V4KJ の直し方の案を 3 つ以上挙げ、守りの強さ・誤検知の残り・実装の大きさを表で比べ、お勧めと理由を書いてある。lefthook の版の違いで hook の中身がどう変わるかを根拠に含める。決めるのは indie とする。
- 調べるだけにする。コード・設定・文書は変えない。直しは、起票の案（題・説明・完了条件）として対応結果に書く。
- 見つけたことごとに、重さ（高・中・低）、根拠（ファイルと行）、再現の手順、確かめたか推測かを分けて書く。問題が無かった観点も、見た範囲と一緒に書く。
- 前からある制限で、設計書に承知のうえと書いてあるものは、新しい問題と分けて書く。
- 許可されずに流せなかった確かめは、試したいコマンドと期待する結果を書く。オーケストレーターが後で流す。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 対象のコードと設計書を読む | DEV  | open | -    |
| 2   | 観点ごとに調べ、再現を試す | DEV  | open | -    |
| 3   | 対応結果にまとめる         | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
