---
specdojo:
  id: prj-0001:pjr-1e0p-allow-orchestrator-brief
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T06:45:24Z"
  completed_at: "2027-01-02T07:53:25Z"
  conclusion: 配る許可の雛形で、読むだけの orchestrator brief を確認なしで実行できるようにした
  derived_from:
    - PJR-9X1J
---

# PJR-1E0P 許可の雛形に、読むだけの orchestrator brief を足す

## 1. 概要

オーケストレーターが起動時に必ず読む orchestrator brief が配る許可の雛形に無く、画面の無い起動では断られる

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- 0.24.0 に入れる（cli の develop へ）。伝言のブランチとは分ける

## 3. 完了条件

- Claude と Codex の、個別のオーケストレーターと統括の許可の雛形で、`specdojo orchestrator brief` と `npx specdojo orchestrator brief` を確認なしで実行できる。ほかの provider の雛形は、許可の仕組みを読み、要るものだけを直し、直さない理由も対応結果に書いてある。
- 許すのは `orchestrator brief` だけで、`orchestrator handoff` などの書き込むコマンドは今までどおり確認が出る。`brief` が何も書き込まないことをコードで確かめてある。
- 既存の project に入っている設定を自動では変えない。届き方（`update` の案内）が対応結果と `CHANGELOG.md` に書いてある。
- このリポジトリで使っている設定（`.claude/`・`.codex/`・`.specdojo/`）は変えない。
- 雛形のテストがあり、全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                         |
| --- | ---------------------------------- | ---- | ---- | ---------------------------- |
| 1   | 雛形を直し、テストと変更履歴を足す | DEV  | done | 全テストは親の検証で確かめる |

## 5. 対応結果

配る許可の雛形に、`specdojo orchestrator brief` と `npx specdojo orchestrator brief` の許可を足した。変更はすべて cli にある。

| provider       | 個別のオーケストレーター                                                                                             | 統括                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Claude Code    | `templates/claude/settings.orchestrator.json` に足した                                                               | `templates/coordinator/claude/settings.coordinator.json` に足した |
| Codex          | `templates/codex/rules/specdojo.rules` に足した                                                                      | `templates/coordinator/codex/coordinator.rules` に足した          |
| Antigravity    | `templates/antigravity/settings.orchestrator.json` に足した（`request-review` のため、許可が無いと確認が出る）       | 統括の雛形は無い                                                  |
| OpenCode       | `templates/opencode/agents/specdojo-orchestrator.md` に足した（`specdojo` の形は確認、`npx` の形は拒否になっていた） | 統括の雛形は無い                                                  |
| GitHub Copilot | 直さない。オーケストレーター用の許可の設定ファイルを配っておらず、雛形の許可は exec の起動フラグだけのため           | 統括の雛形は無い                                                  |

- 許す範囲: `orchestrator brief` だけ。`orchestrator handoff` などには許可を足していない。
- `brief` の書き込みの確認: `src/orchestrator/brief.ts` と、そこから呼ぶ設定・登録簿・受信箱・お知らせ・配った写しの処理を読み、ファイルとブランチの書き込みも通信も無いことを確かめた。例外として、統括を宣言した設定で流す `git status` が Git の index の控えを書き直しうるため、`src/orchestrator/brief-setup.ts` で `--no-optional-locks` を付けた。
- 届き方: 新しく導入する project には雛形から入る。既存の project の設定は自動では変わらず、`npx specdojo update --files-only` が示す差分を利用者が取り込む。`CHANGELOG.md` の `Unreleased` にも書いた。
- 変えていないもの: このリポジトリで使っている `.claude/`・`.codex/`・`.specdojo/` と、cli のリポジトリの同じ設定。
- テスト: `tests/src/orchestrator/brief-permissions.test.ts`（雛形が `brief` だけを許すこと）を新しく作り、`tests/src/orchestrator/brief.test.ts` に index を書き直さないことの確認を足した。executor では流しておらず、親の検証で確かめる。
- 文書: コマンドリファレンス（日本語・英語）と、オーケストレーター・Claude の設定の設計書を合わせた。

残る確認: Codex の rule を実物の `codex execpolicy check` で読ませる確認は、agent の許可の範囲で実行できなかった。人が流して確かめる。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 雛形の差分を読み、足したのが `orchestrator brief` だけであることを確かめた。
- 残っていた確認: 配る Codex の rule 2 つを `codex execpolicy check` で読ませた。`npx specdojo orchestrator brief` は `allow`、`orchestrator handoff` は当たる規則が無い（今までどおり確認が出る）。
- 全テスト 12,799 件が通り、cli の `develop` に取り込んだ。このリポジトリで使う設定は変えていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-9x1j-message-brief-and-body]]: この項目の起票元
- [[prj-0001:pjr-ew25-orchestrator-brief-command]]: `orchestrator brief` を作った項目
- [[sysd-orchestrator-agent-settings]]: 許可の設計
- [[specdojo:command-reference-orchestrator]]: コマンドの説明
