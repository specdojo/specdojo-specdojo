---
specdojo:
  id: prj-0001:pjr-94x6-agent-protected-paths-gap
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T21:58:49Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T23:36:58Z"
  conclusion: hook のスクリプト・agent への指示の正本・node_modules/.bin などを保護の一覧に加えた。このリポジトリの claude の設定に足す 9 件は、保護された設定なので indie の承認を待つ
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-94X6 hook のスクリプトと agent への指示の正本を、保護の一覧に加える

## 1. 概要

agent が書き換えると hook や後の agent の動きが変わるファイルが保護の一覧に無いため、判定に加える

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- E5GJ の F-03・F-04: `lefthook.yml` が呼ぶ `tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`、`.github/instructions/`、`.github/copilot-instructions.md`、`opencode.json`、`.npmrc`、`.remarkrc.yaml`、`.gitattributes`、`.devcontainer/` は、`isAgentProtectedConfigPath`（`src/exec/agent-protected-config.ts`）が false を返す（オーケストレーターが確かめた）
- E5GJ の F-05・F-11: `node_modules/.bin` と `@specdojo/*`、`.claude/settings.local.json` の扱いも穴として挙がっている

## 3. 完了条件

- F-03・F-04 に挙げたファイルを、agent が変えたら統合の前に止める。`.specdojo/<provider>/` のオーケストレーターの指示書も対象に入っていることを確かめる。
- F-05・F-11 は、誤検知で正しい run を止めないかを確かめ、直すか見送るかを理由とともに対応結果に書く。
- 今ある repository の task（`tools/` やテンプレートを正しく直すもの）が必要以上に止まらない範囲にする。プロダクトのリポジトリの `templates/` の下は対象にしない。
- provider ごとの権限の設定（配布するテンプレート）に同じ場所の拒否が要るかを確かめ、要るなら案を対応結果に書く。
- 判定と統合前の停止のテストがあり、仕様と利用者向けの文書の一覧が実装と合う。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                     |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 判定の定義・呼び出し元・provider の権限設定を読み、足す範囲を決めた      |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 判定・起動前後の比較・テンプレート・テスト・仕様・ガイド（日英）を直した |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテスト・整形・lint を流した。全件は親の検証で確かめる        |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/exec/agent-protected-config.ts` の固定の定義に次を足した。起動前後の比較と統合前の再検査は同じ判定を使うため、どちらでも `agent-config-write` で止まる。
  - ディレクトリ: `.github/instructions/`、`.devcontainer/`。
  - ファイル: `.github/copilot-instructions.md`、`opencode.json`、`.npmrc`、`.remarkrc.yaml`、`.gitattributes`、`tools/install-lefthook.mjs`。
  - glob（新設の `PROTECTED_PATH_GLOBS`）: `tools/specdojo-*.mjs`。
- 起動前後の比較は、`tools/` と `.github/` の直下のファイルも見るようにした（配下の全体は辿らない）。
- `.specdojo/<provider>/` のオーケストレーターの指示書（`.specdojo/codex/orchestrator.md`、`.specdojo/antigravity/orchestrator.md`）は、既存の `.specdojo/` の保護に入っていることをテストで確かめた。
- 範囲は名前で絞った。`tools/` のほかのファイル（`tools/hook-tool.mjs`、`tools/release/**` など）と `templates/` の下（`templates/lefthook/tools/specdojo-pre-commit.mjs` など）は対象外で、テストで確かめている。
- 仕様 `scp-SEC-002`（`cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`）と、利用者向けの exec設定ガイド（日英）の一覧を実装に合わせた。英語版は翻訳元のハッシュを更新した。

### 5.2. F-05 と F-11 の判断

- F-05（`node_modules/.bin` と `@specdojo/*`）: 直した。起動前後の比較の対象に `node_modules/.bin` と `node_modules/@specdojo` を足した。
  - 誤検知: executor の検証（`npm run`、`npx`、build、test）はこの 2 か所を書き換えない。task worktree の `node_modules` は worktree ごとの実体で、ほかの run の影響を受けない。executor が root で `npm install` を流して起動用のリンクが増減した場合は止まるが、これは依存の変更で、もともと `package.json` の保護で人の確認に回る。
  - 残る穴: `.bin` はリンクそのものを見るため、リンク先の package の中身（例: `node_modules/markdownlint-cli2/`）の書き換えは検知しない。`node_modules` の全体の比較は数百 package の走査になるため見送り、仕様の文を実装の範囲に合わせた。
- F-11（`.claude/settings.local.json`）: 見送った。ignore 済みのときに保護から外しているのは PJR-T84C の誤検知の対処で、claude 自身が実行時に書くファイルのため、内容の変化を block に戻すと正しい run を止める。Git の判定ができないときは今も保護する。直す案は「block せず、runner が reporter・再開の起動の前に起動前の内容へ戻す（無かった場合は消す）」で、claude の実機で書き込みの有無を確かめる必要があるため、別の項目での対応を勧める。

### 5.3. provider ごとの権限の設定

- claude: `cli:templates/claude/settings.edit.json` の deny は、判定の定義と一致することを unit test（`provider-scaffold.test.ts`）が照合しているため、配布するテンプレートに同じ場所の `Edit` の deny を足した。導入済みのリポジトリの `.specdojo/claude/settings.edit.json` は保護された設定のため変えていない。足す案は次のとおり（`Edit(.jenkins/**)` と `Edit(./Jenkinsfile)` のそれぞれ後ろ）。

```json
[
  "Edit(.github/instructions/**)",
  "Edit(.devcontainer/**)",
  "Edit(./.github/copilot-instructions.md)",
  "Edit(./opencode.json)",
  "Edit(./.npmrc)",
  "Edit(./.remarkrc.yaml)",
  "Edit(./.gitattributes)",
  "Edit(./tools/install-lefthook.mjs)",
  "Edit(./tools/specdojo-*.mjs)"
]
```

- antigravity: 起動のたびに判定の定義から deny を組み立てる（`cli:src/exec/antigravity-session.ts`）ため、設定の変更は要らない。glob を書けないので、`tools/` の下に今あるスクリプトを列挙して拒否するようにした。
- opencode: executor の `edit` は `docs/**`・`src/**`・`tests/**` だけを許す許可リストで、今回の場所はもともと書けない。変更は要らない。
- codex・copilot: path で書き込みを絞る設定が無い。runner の起動前後の比較と統合前の再検査で止める。

### 5.4. 迷った点

- `.agents/specdojo-orchestrator.agent.md`（F-04 に挙がるが、本項目の入力には無い）は足していない。既存のテストが「保護しない」ことを確かめており、プロダクトのリポジトリでは正本として task が直す対象のため。保護するかは別に判断が要る。
- cli の `lefthook.yml` が呼ぶ `tools/hook-tool.mjs`・`tools/check-evidence-secrets.mjs`・`tools/protect-main-push.mjs` などは足していない。完了条件の「`tools/` を正しく直す task を必要以上に止めない」に従い、配布する名前（`tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`）に限った。cli では hook が `src/` も実行するため、path の保護では閉じない。
- `eslint.config.js`・`vitest.*.config.ts`・`.markdownlint.yaml`・`.prettierrc.yaml` は親の検証が読み込むが、F-03・F-04 に無いため足していない。
- `templates/agent-skills/specdojo-exec-in-session/SKILL.md` の「主なもの」の列挙は直していない。写しの `.agents/skills/` が保護された設定で、commit の hook が写しを作り直すため。正本の一覧は実装を指しており、内容は誤りにならない。

### 5.5. CHANGELOG に書く事項

- 区分: Security（specdojo）。
- 文案: 「agent が書き換えると hook や後の agent の動きが変わるファイルを、保護された設定に加えました。対象は `tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`・`.github/instructions/`・`.github/copilot-instructions.md`・`opencode.json`・`.npmrc`・`.remarkrc.yaml`・`.gitattributes`・`.devcontainer/` です。agent がこれらを変えた run は `agent-config-write` で止まり、統合されません。起動前後の比較は `node_modules/.bin` と `node_modules/@specdojo` も見ます。導入済みのリポジトリは、`.specdojo/claude/settings.edit.json` の deny に同じ場所を足してください（`specdojo update` で反映できます）。」
- `specdojo update` で反映できるかは確かめていない。公開の前に確かめて、文案の最後の括弧を直す。

### 5.6. 成果物

- `cli:src/exec/agent-protected-config.ts`、`cli:src/exec/antigravity-session.ts`
- `cli:templates/claude/settings.edit.json`
- `cli:tests/src/exec/agent-protected-config.test.ts`、`cli:tests/src/exec/antigravity-session.test.ts`、`cli:tests/src/shared/provider-scaffold.test.ts`、`cli:tests/src/exec/worktree-ops.integration.test.ts`
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/en/specdojo/guides/exec-config-guide.md`

### 5.7. 検証

- 変えた範囲の unit test 6 ファイル（208 件）と、integration test のうち保護に関わる 9 件が通った。
- 変えたファイルの `prettier --check` と `eslint` が通った。
- 型検査と全件のテスト・lint は親の検証で確かめる。

### 5.8. 残課題

- 保護された設定の変更（人またはオーケストレーターが適用する）: prj-0001 の `.specdojo/claude/settings.edit.json` の deny に、上の 9 件を足す。
- F-11 の直しと、`.bin` のリンク先の package の中身の検知は、別の項目で扱う。
- この変更の後、cli の `.github/instructions/`・`.devcontainer/`・`.gitattributes`・`.remarkrc.yaml`・`opencode.json`・`tools/install-lefthook.mjs` を直す task は executor では止まる。申し送りを人またはオーケストレーターが適用する運用になる。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]
