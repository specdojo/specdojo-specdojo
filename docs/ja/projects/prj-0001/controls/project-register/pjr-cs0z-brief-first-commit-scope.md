---
specdojo:
  id: prj-0001:pjr-cs0z-brief-first-commit-scope
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T09:47:09Z"
  completed_at: "2026-12-31T11:10:08Z"
  conclusion: 導入の直後の案内を、設定だけを main に置き project の文書を入れない手順にそろえた
  derived_from:
    - PJR-T9Q7
---

# PJR-CS0Z 導入の直後の案内を、project の文書を main に入れない手順にそろえる

## 1. 概要

init の直後に orchestrator brief が config init を案内し、続く git add . で project の文書まで main に入る。設定だけを main に置く決定に合わせる

## 2. 入力

- PJR-SQMZ の通しの確かめで見つけた。0.24.0 に入れる
- 変える場所は src/orchestrator/brief.ts の、段階 0 と最初の commit の案内
- validate:history-links は今の specdojo-specdojo に無い script のため流さない（PJR-JR7E）

## 3. 完了条件

- project がまだ無い設定で、今のブランチが `develop` 以外のとき、`orchestrator brief` の次の一手が `npx specdojo project add --project <project-id> --name <name>` を案内する。`develop` のときは今の `config init` のまま。
- `main` の最初の commit を案内するとき、project の `base_path` に文書があれば、`git add . ":(exclude)<base_path>"` を案内する。無ければ今の `git add .` のまま。`integration_branch` が今のブランチと同じ設定では除かない。
- 統括を宣言した設定の案内（`project-setup`）は変わらない。
- 上の場合分けの単体テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 日英の案内文と、`brief` の出力を説明するリファレンス（日本語版と英語版）が動きに合っている。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）と `CHANGELOG.md` は変えない。`CHANGELOG.md` に書く事項は、個票の対応結果に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                                              |
| --- | --------------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | `brief` の段階 0 と最初の commit の案内を直す | DEV  | done | `cli:src/orchestrator/brief.ts`・`brief-setup.ts`                 |
| 2   | 場合分けの単体テストを足す                    | DEV  | done | `cli:tests/src/orchestrator/brief.test.ts`。実行は親の検証で行う  |
| 3   | リファレンスの日本語版と英語版を直す          | DEV  | done | `command-reference-orchestrator.md`。英語版の翻訳元の版も合わせた |

## 5. 対応結果

### 5.1. 実施内容

- project が無い設定では、`develop` なら今の `config init`、ほかのブランチ（ブランチに居ないときを含む）なら `project add` を案内する。
- `main` に commit が無いとき、設定にある project の `base_path` が作業ツリーにあれば、最初の commit から除き、後で統合ブランチに commit することを文に足す。`base_path` が無いとき、`integration_branch` が `main` のとき、`main` 以外のブランチでは `git add .` のまま。
- commit のコマンドを組み立てる部分は `project-setup` と共通の関数にした。`project-setup` の文とコマンドは変えていない。
- `brief` の案内文は `output_locale` によらず英語だけである。`init` の日英の案内文は、設定と土台を `main` に commit する流れのままで合うため、変えていない。

### 5.2. CHANGELOG の文案

- 区分: Changed
- 文案: `orchestrator brief` は、project の文書を `main` に入れない手順を案内します。project が無い設定では、`develop` 以外のブランチで `config init` の代わりに `project add` を案内し、`main` の最初の commit では project の `base_path` を除きます。

### 5.3. 残課題

- 導入の skill（`cli:templates/agent-skills/specdojo-onboarding/SKILL.md`）は、段階 0 で `config init` を、段階 1 で `main` の最初の commit に `git add .` を案内したままで、`brief` と食い違う。`.agents/` と `.claude/` に写しがあり、保護された設定と一緒に直す必要があるため変えていない。段階 0 は「`brief` の `next` のコマンドに `--dry-run` を付けて差分を示す」、段階 1 は「`brief` が示す commit のコマンドを使う」に改める案とする。
- `project add` は人の名簿とロール定義を作らない（`project prepare` が作る）。統括を宣言していない設定の `brief` は `project prepare` を案内しないため、名簿の無いまま段階 2 へ進む。`brief` で案内するかを決める必要がある。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md` は、最初の project を `config init --project` で作る流れだけを書いている。上の 2 件の扱いが決まった後に合わせる。

### 5.4. 統合の後の確かめ（2026-12-31）

- 対話の `init` の直後に `project add` が案内され、その後の `git add .` で project の文書が `main` に 0 件であることを、一時フォルダで確かめた。
- 残課題の 1 件目（導入の skill）は PJR-SQMZ で反映した。2 件目は、skill の段階 1 が `project prepare` を案内するため、対話では名簿が作られる。3 件目の BPS の更新は、別の項目で扱う。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
