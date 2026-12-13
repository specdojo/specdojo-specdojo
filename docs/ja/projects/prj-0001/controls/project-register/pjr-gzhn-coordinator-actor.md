---
specdojo:
  id: prj-0001:pjr-gzhn-coordinator-actor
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
  registered_at: "2026-12-13T12:03:55Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T12:35:56Z"
  conclusion: 予約名 coordinator-orchestrator と予約名ごとの許す操作の表を足し、exec の --by では拒否するようにした（cli feature/coordinator）。操作名を渡さないコマンドは既定で拒否する。本文の文の案は、統括の本文（V6A8）と合わせて反映する
  derived_from:
    - PJR-FRTY
---

# PJR-GZHN 統括の予約名 coordinator-orchestrator と許す操作を足す

## 1. 概要

予約名 coordinator-orchestrator を足し、予約名ごとに許す操作の表で登録簿の各コマンドを絞り、exec の --by では受け付けない

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 1 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator-orchestrator` が登録簿の予約名（`RESERVED_REGISTER_ACTORS`）に足され、登録簿の `--by` で受け付けられる。
- 予約名ごとに許す操作の表を持つ形になり、`coordinator-orchestrator` に許すのは設計の文書の「許さない操作を止める場所」と「予約名 `coordinator-orchestrator` の扱い」のとおり（他の project への `add` の todo・question・note、`update` の `--autopilot approved|-`、統括の project の中の epic・decision・todo の起票と `update`）だけで、close・reject・defer・reopen など他の操作は記帳の前に終了コード 1 で拒否される。`--approval-ref` は 4 番の子で足すため、この項目では扱わない。
- 既存の予約名（`SpecDojo`・`specdojo-orchestrator`・`night-orchestrator`）は今の振る舞いのまま全部の操作を許す。
- exec の記帳の `--by`（`assertValidExecActor`）は `coordinator-orchestrator` を拒否する。
- 単体テストで、許す操作・拒否する操作・既存の予約名の振る舞い・exec での拒否を確かめている。
- オーケストレーターの本文の `--by` の予約名の記述に足す文の案が、個票の対応結果と報告の `handoff` に書かれている（本文と各環境のラッパーは保護された設定を含むため executor は変えない）。コマンドリファレンス・登録簿運用ガイドの予約名の説明が直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                                                                                                    |
| --- | --------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------- |
| 1   | 予約名と許す操作の表を `src/shared/specdojo-members.ts` に足す              | DEV  | done | `RESERVED_ACTOR_PERMISSIONS`・`assertRegisterActorMayPerform`。exec は `assertValidExecActor` で拒否    |
| 2   | 登録簿の `add`・`update` に操作を渡し、他の操作は既定で拒否する             | DEV  | done | `registerEventActor(opts, operation)`。操作を渡さない呼び出しは `coordinator-orchestrator` に拒否される |
| 3   | 単体テストを足す                                                            | DEV  | done | `tests/src/shared/specdojo-config.test.ts`                                                              |
| 4   | コマンドリファレンス・登録簿運用ガイド・exec 運用ガイドの予約名の説明を直す | DEV  | done | 3 文書                                                                                                  |
| 5   | 親の検証（`npm test` など）                                                 | DEV  | open | executor では実行しない。親 runner が実行する                                                           |

## 5. 対応結果

実装（cli の `feature/coordinator` で統合する）:

- `RESERVED_REGISTER_ACTORS` に `coordinator-orchestrator` を追加。予約名ごとの許す操作の表 `RESERVED_ACTOR_PERMISSIONS` を持つ形にし、既存の 3 つは全操作を許す。
- `coordinator-orchestrator` は、他の project への `add`（todo・question・note）、`update` の autopilot だけの変更、統括の project の中の epic・decision・todo の `add` と `update` だけを通す。他の操作は、操作を渡さない呼び出しも含めて、記帳の前に例外（終了コード 1）で拒否する。
- 統括の project は、設定の project に `coordinator` の宣言があるかで判定する。宣言の形は設計の別の子で足すため、今は存在の有無だけを見る。
- `assertValidExecActor` は `coordinator-orchestrator` を拒否し、エラーの一覧にも並べない。
- 単体テストで、許す操作・拒否する操作・既存の予約名・exec での拒否を確認した（`specdojo-config.test.ts` 43 件が通る）。
- 文書: `command-reference.md`・`register-operation-guide.md`・`exec-operation-guide.md` の予約名の説明を直した。

`CHANGELOG.md` の区分と文案（変更しない）:

- 区分: Added
- 文案: `register` の `--by` に予約名 `coordinator-orchestrator` を追加し、予約名ごとに許す操作を絞る仕組みを導入（`exec` の `--by` では受け付けない）。

オーケストレーターの本文の `--by` の予約名の記述に足す文の案（本文と各環境のラッパーは保護された設定のため人が反映する）:

- 「`--by` の予約名には、統括オーケストレーター用の `coordinator-orchestrator` がある。許す操作は、他の project への `add`（todo・question・note）、autopilot だけの `update`、統括の project の中の epic・decision・todo の `add` と `update` に限る。`exec` の `--by` では使えない。」

残課題:

- 親の検証（`npm test` を含む）は親 runner が実行する。
- 登録簿の他のコマンド（transition など）は操作名を渡していない。既定で拒否されるため、エラーの文の操作名は `(unspecified)` になる。必要なら各コマンドの名前を渡す。
- 設計の文書の「現状」の表（`coordinator-orchestrator-guide`）は、今回の実装で古くなった記述（予約名は操作を問わず通る等）を含む。設計の正本のため触れていない。

## 6. 関連ドキュメント

- `specdojo:coordinator-orchestrator-guide`
- [[prj-0001:pjr-gzhn-coordinator-actor]]
