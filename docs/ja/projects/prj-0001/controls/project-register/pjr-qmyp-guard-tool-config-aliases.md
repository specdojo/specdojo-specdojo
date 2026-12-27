---
specdojo:
  id: prj-0001:pjr-qmyp-guard-tool-config-aliases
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
  registered_at: "2026-12-27T16:56:24Z"
  due_on: null
  completed_at: "2026-12-27T19:10:04Z"
  conclusion: 検査の道具の設定・.gitattributes・hook と action の置き場を保護に足し、止めたときの記録で認証情報の値を伏せ、申し送りが消えないようにした。配布する許可の設定への追加は案まで
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-QMYP 検査の道具の設定の別名と、保護の記録に出る値の扱いを直す

## 1. 概要

remark などの設定の別名が守る名前に無く、止めたときの記録に認証情報の値が入りうる。守る範囲と、値の伏せ方を決めて直す。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-06・S-10・P-05（重さ 中・低）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある

## 3. 完了条件

- `.remarkrc.mjs`・`.markdownlint-cli2.cjs`・`.prettierrc.cjs`・入れ子の `.gitattributes`・`.husky/`・`.github/actions/` などのうち、守る名前の範囲を決めて加え、理由を書く。
- コードとテストを親の検証が実行する作りでは防げないことを、設計書に書く。
- 保護で止めたときの記録に、`.npmrc` などの認証情報の値が入らない。伏せたことが記録から分かる。
- `_TODO_` を含む申し送りが、記録で消えない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                         |
| --- | -------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | done | コードを読んで 3 件とも確かめ、再現の手順はテストにした。手では流していない  |
| 2   | 直してテストを足す                     | DEV  | done | テストと型の検査は executor では流していない。親の検証で確かめる             |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | 実行の設定ガイドとコマンドリファレンスは日英。システム設計は日本語版だけある |

## 5. 対応結果

### 5.1. 守る名前の範囲

基準は「親の検証・hook・CI が読み、書いたコードが実行される設定」と「確認の差分を隠せる設定」とした。検査を緩めるだけの変更は差分に出るため、止めない。

| 名前                                                                                          | 扱い                     | 理由                                                                                                                                                       |
| --------------------------------------------------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.remarkrc*`、`.prettierrc*`、`prettier.config.*`、`.markdownlint-cli2.*`                     | どの階層でも守る         | 道具は文書の場所から上へたどって読む。JavaScript の設定は実行され、YAML や JSON の設定も plugin として手元の JavaScript を読み込める                       |
| `.markdownlint.js`・`.cjs`・`.mjs`                                                            | どの階層でも守る         | 実行される                                                                                                                                                 |
| `.gitattributes`                                                                              | どの階層でも守る         | `-diff` で申し送りと確認の差分を隠せる                                                                                                                     |
| `.husky/`、`.github/actions/`                                                                 | 最上位のディレクトリごと | Git の hook と、workflow が呼ぶ action。`.husky` をリンクに替えることも止める                                                                              |
| `.markdownlint.yaml`・`.markdownlint.json` など、`.editorconfig`、`.prettierignore`           | 守らない                 | 値しか書けず、コードを実行できない                                                                                                                         |
| `eslint.config.*`、`vitest.config.*`、テスト、`src/`、入れ子の `package.json`・`package.yaml` | 守らない                 | 開発の task が変える成果である。守っても、親の検証がテストを実行するリポジトリでは同じことができる。入れ子の `package.json` には `prettier` の項目も書ける |

- ignore 済みの設定も止める。agent が `.gitignore` を同時に変えて外せないようにするため。作業ツリーの中の `tmp/` に置いた設定も止まる。
- 入れ子の `node_modules` の中は見ない。

### 5.2. 実施内容

- `cli:src/exec/agent-protected-config.ts`: 上の範囲を足した。起動前後の比較は、`.git` と `node_modules` を除く作業ツリー全体から名前を探す。差分を取る Git には、利用者の色や外部の diff の設定を効かせない。
- `cli:src/exec/protected-diff-redaction.ts`（新規）: 記録に書く差分の値を `[REDACTED]` に替える。
  - `.npmrc`: `true`・`false` 以外の値、コメント、`=` の無い行を伏せる。Git が範囲の行に写す中身も落とす。
  - 手元用のファイル（名前に `.local.` か `lefthook-local.` を含むもの）: 中身のすべてを伏せる。
  - ほかの保護された設定: 記録の伏せ字と同じ規則で、既知の形の値だけを伏せる。
- 伏せた差分の前の行に、伏せたことと、値を作業ツリーで確かめることを書く。`exec handoff apply` は伏せた差分を適用せず、手での反映を案内して止まる（`cli:src/exec/handoff.ts`）。`[REDACTED]` を設定へ書き込まないためである。
- git の除外の対象のファイルは、差分を取れないか空であることだけが記録に出て、中身は出ない。commit の無いリポジトリでも、未追跡のファイルと stage 済みのファイルの差分は伏せてから書く。コードの経路を読んで確かめ、動きは変えていない。
- `cli:tests/src/exec/agent-protected-config.test.ts`: 親の検証で落ちたテストは、流す人の global の除外設定で `.claude/settings.local.json` が未追跡として出ないことが原因だった。テスト用のリポジトリに `core.excludesFile` を置いて global の設定を効かせないようにし、除外の対象（commit の有無の両方）と、commit の無いリポジトリの stage 済みのファイルのテストを足した。
- `cli:src/exec/protection-handoff.ts`: 申し送りを未記入とみなすのは、雛形の案内の行だけのときに限った。最上位に置いた新しいファイルの記録（`cli:src/exec/worktree-ops-commit.ts`）にも同じ消え方があり、合わせて直した。
- 文書: 実行の設定ガイドとコマンドリファレンス（exec）の日英、システム設計横断ルールの `scp-SEC-002`。コードとテストを親の検証が実行するリポジトリでは防げないことを、ガイドと `scp-SEC-002` に書いた。`status` は変えていない。

### 5.3. 保護された設定の変更の案

反映していない。今は runner の前後の比較だけで止まる。配布する雛形も、反映の判断を分けるため、PJR-CVE5 と同じく変えていない。

`cli:templates/claude/settings.edit.json` と `.specdojo/claude/settings.edit.json` の `deny` で、`"Edit(.devcontainer/**)",` の次に足す。

```json
"Edit(.husky/**)",
"Edit(.github/actions/**)",
"Edit(**/.remarkrc*)",
"Edit(**/.prettierrc*)",
"Edit(**/prettier.config.*)",
"Edit(**/.markdownlint-cli2.*)",
"Edit(**/.markdownlint.js)",
"Edit(**/.markdownlint.cjs)",
"Edit(**/.markdownlint.mjs)",
"Edit(**/.gitattributes)",
```

`cli:templates/antigravity/settings.edit.json` と `.specdojo/antigravity/settings.edit.json` の `deny` には、次を足す。実行時は runner がこの 2 つを自動で足す。

```json
"write_file(.husky/)",
"write_file(.github/actions/)",
```

雛形に反映するときは、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` の除外を消して期待値に上の規則を足し、実行の設定ガイドの日英の「同じです」の文も直す。

### 5.4. CHANGELOG に書く事項

- 区分: 修正
- 文案: agent が `.remarkrc.mjs`・`.prettierrc.cjs`・`.markdownlint-cli2.cjs` などの検査の道具の設定、`.gitattributes`（どちらも下の階層を含む）、`.husky/`、`.github/actions/` を変えると、統合の前に止まるようにしました。今までは最上位の決まった名前だけを見ていました。これらを変える作業は、保護された設定の変更として人が反映してください（PJR-QMYP）。
- 文案: 保護された設定の変更で止めたとき、result に書く差分の、認証情報を含みうる値を `[REDACTED]` に伏せるようにしました。伏せた差分は `exec handoff apply` で適用できないため、残っている作業ツリーで確かめて手で反映します（PJR-QMYP）。
- 文案: agent の申し送りに `_TODO_` の文字があると、保護で止めたときの記録で申し送りが消えていた問題を直しました（PJR-QMYP）。

### 5.5. 残課題

- テスト・型・lint は親の検証で確かめる。executor は流していない。
- 既知の形に当たらない認証情報を、`.npmrc` と手元用のファイル以外に書いた場合は伏せられない。
- P-05 の前半（`-C` の範囲がサブモジュールなどを拒む）は、完了条件に無いため扱っていない。
- in-place の run の間に、作業ツリーの中へ別の worktree や clone を作ると、その中の設定で止まる。worktree の既定の置き場は作業ツリーの外である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable|PJR-W3MW]]: 由来の監査（S-06・S-10・P-05）
- [[prj-0001:pjr-cve5-guard-lefthook-local-config|PJR-CVE5]]: lefthook の設定の別名を守った項目
- [[specdojo:exec-config-guide|実行の設定ガイド]]: 守るパスと記録の説明
- [[sysd-cross-cutting-policy|システム設計横断ルール]]: `scp-SEC-002`
