---
specdojo:
  id: prj-0001:pjr-v01a-attach-node-pty-hint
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
  registered_at: "2026-12-14T22:19:29Z"
  completed_at: "2026-12-14T22:33:18Z"
  conclusion: node-pty が読めないときの attach の案内（通知が届かないことと直し方）、doctor の node-pty の確かめ（読めなければ警告、終了コードは変えない）、統括のガイドの環境ごとの前提を feature/coordinator に足した（7a4b391）
  derived_from:
    - PJR-481X
---

# PJR-V01A orchestrator attach で node-pty が使えないときの案内と doctor の確かめを足す

## 1. 概要

node-pty が読めず通知なしの launch に切り替わるとき、通知が届かないことと直し方を示し、doctor で node-pty を確かめられるようにし、統括のガイドに環境ごとの前提を書く

## 2. 入力

- node-pty を本家の 1.2.0-beta.19 に上げ、Linux の x64・arm64 も組み立て済みのバイナリで入るようにした（feature/coordinator の a760463）。それ以外の環境（Alpine など）向けの案内として足す
- 利用者の判断: @lydell/node-pty は個人の保守で出どころの証明が無いため使わず、本家の node-pty を使う

## 3. 完了条件

- `orchestrator attach` が `node-pty` を読めずに `launch` へ切り替えるとき、stderr の案内が次を示している。
  - register の変化の通知が届かないこと。
  - 直し方。Linux（WSL・devcontainer を含む）では、ビルドの道具（Debian 系は `sudo apt install build-essential python3`）を入れて `npm rebuild node-pty` する。組み立て済みのバイナリが無い環境（Alpine など）であることも分かるようにする。
- `specdojo doctor` が `node-pty` を読めるかを確かめ、読めないときは警告として 1 行と直し方を出している。読めないことで `doctor` を失敗（終了コード 1）にしない。`optionalDependencies` のため、無いことは誤りではない。
- 統括のガイド（`docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`）の attach の節に、環境ごとの前提を書いている。`node-pty` 1.2.0-beta.19 は Windows・macOS・Linux の x64・arm64 向けの組み立て済みのバイナリを同梱し、ビルドが要らないこと。それ以外の環境ではビルドの道具が要り、無ければ通知なしで起動すること。
- 案内と `doctor` の確かめは、`node-pty` の読み込みを差し替えたテストで確かめている（読めるとき・読めないとき）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                             |
| --- | --------------------------------------------------------------------------- | ---- | ---- | -------------------------------- |
| 1   | `attach` の `launch` への切り替えに、通知が届かないことと直し方の案内を足す | DEV  | done | `cli:src/orchestrator/attach.ts` |
| 2   | `doctor` に `node-pty` の確かめを足す                                       | DEV  | done | 読めなくても警告のみ             |
| 3   | 読めるとき・読めないときのテストを足す                                      | DEV  | done | テストの実行は親の検証           |
| 4   | 統括のガイドとコマンドリファレンスに反映する                                | DEV  | done | -                                |

## 5. 対応結果

- `attach`: `node-pty` を読めないとき、register の変化が通知されないことと直し方を stderr に出す。読み込みの誤りは 1 行目だけを示す。
- `doctor`: `node-pty` の行を足した。読めないときは警告と直し方を出し、終了コードは変えない。
- 文書: 統括のガイドの `PTY` の節に環境ごとの前提を書き、コマンドリファレンスの `orchestrator attach` の切り替えの説明を合わせた。
- 成果物: `cli:src/orchestrator/attach.ts`、`cli:src/doctor/doctor.ts`、`cli:src/commands/doctor.ts`、`cli:tests/src/orchestrator/attach.test.ts`、`cli:tests/src/doctor/doctor.test.ts`、`cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`、`cli:docs/ja/specdojo/references/command-reference.md`。
- 残課題: npm は `optionalDependencies` の導入に失敗すると package を取り除くため、その場合は `npm rebuild node-pty` では直らない。案内には「`node-pty` 自体が無ければ `specdojo` を入れ直す」を添えた。Alpine などの実機では確かめていない。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
- [[prj-0001:pjr-481x-orchestrator-attach]]
