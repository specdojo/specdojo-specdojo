---
specdojo:
  id: prj-0001:pjr-5425-orchestrator-reads-inbox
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
  registered_at: "2026-12-13T10:44:39Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T11:17:48Z"
  conclusion: doctor が受信箱の件数を project ごとに出し、運用ガイドで受信箱を読むことを主な経路にした（cli develop 8f4e351）。本文の文案は個票にある
  derived_from:
    - PJR-9C2B
  depends_on:
    - PJR-ERGC
---

# PJR-5425 オーケストレーターがセッションの始めと作業の区切りに受信箱を読む

## 1. 概要

9C2B の B（受信箱）は H9JD で作ったが、受け手が気づく手段は仕分けの routine（`orchestrator inbox-triage`）だけで、prj-0001 では有効にしていない。利用者の判断で routine は使わず、オーケストレーターが動くとき（セッションの始めと作業の区切り）に受信箱を読む形にする。そのために、セッションの始めに流す `doctor` が受信箱の件数を出し、オーケストレーターの本文と登録簿運用ガイドにその読み方を書く。

## 2. 入力

- 利用者の判断（2026-12-13、indie）: 仕分けの routine は要らない。オーケストレーターが動くときに受信箱を読めばよい。仕分けで許すのは question・handoff の起票と優先度の案だけで、実行の判断はセッションで行うため
- H9JD で作った register triage・orchestrator inbox-triage・routine の雛形 rtn-orchestrator-inbox-triage は消さずに残し、人がしばらく開かない project 向けの任意のものとして位置づける
- 長いセッション（何日も続くもの）で途中に届いた項目を見落とさないよう、作業の区切り（項目の close、run の終わりなど）にも受信箱の件数を見る。ERGC と同じく 0.18.0 に入れる

## 3. 完了条件

- `npx specdojo doctor` が、設定の各 project の受信箱（`generated/pjr-inbox.md` と同じ判定）に項目があるとき、project ごとに 1 行の注意（`notice` の行と同じ形。例: `[!!] inbox <project-id>`、件数と、受信箱の一覧のパスまたは読むためのコマンドの案内）を出す。0 件の project の行は出さない。
- 受信箱の件数を数える処理は、`register build` が受信箱の一覧を作る判定と同じ関数を使い、判定を二重に持たない。
- 単体テストで、受信箱に項目がある・無い・仕分け済み（`triage` event あり）の 3 つの場合の `doctor` の出力を確かめている。
- 登録簿運用ガイドの「よその project から来た項目を仕分ける（受信箱）」の節が、受け手のオーケストレーターがセッションの始めと作業の区切りに受信箱を読むことを主な経路として書き、仕分けの routine（`rtn-orchestrator-inbox-triage`）を人がしばらく開かない project 向けの任意のものとして位置づけ直している。コマンドリファレンスの `doctor` の説明に受信箱の行が足されている。
- オーケストレーターの本文（`.agents/specdojo-orchestrator.agent.md`）の「セッションの始めと終わり」に足す文の案（セッションの始めに受信箱を読む、作業の区切りにも件数を見る、読んだ項目は優先度を決めて着手・question の起票・却下のどれかにする）が、個票の対応結果と報告の `handoff` に書かれている。本文と各環境のラッパーは保護された設定を含むため executor は変えず、反映はオーケストレーターが利用者の承認のもと feature ブランチで行う。
- 親の検証（`npm test` を含む）が通る。
- `CHANGELOG.md` の未リリースの節に変更が足されている。

## 4. 作業内容

1. `src/doctor/doctor.ts` の `noticeDoctorChecks` と、`src/register/inbox.ts` の受信箱の判定を読み、受信箱の件数を数える処理を判定の関数から呼べる形にする。
2. `doctor` に受信箱の行を足し、単体テストを書く。
3. 登録簿運用ガイドとコマンドリファレンスを直し、`CHANGELOG.md` に足す。
4. オーケストレーターの本文に足す文の案を、対応結果と `handoff` に書く。

## 5. 対応結果

実施内容:

- `cli:src/doctor/doctor.ts` に `inboxDoctorChecks` を足し、`specdojo doctor` が設定の各 project の受信箱に項目があるとき `[!!] inbox <project-id>` の 1 行（件数と `pjr-inbox.md` の読み方）を出すようにした。件数は `register build` と同じ `collectRegisterInboxEntries` で数え、0 件の project は出さない。
- `cli:tests/src/register/inbox.test.ts` に、項目なし・項目あり・仕分け済み（`triage` event あり）の出力の単体テストを足し、通ることを確かめた。
- 登録簿運用ガイドの受信箱の節を、オーケストレーターがセッションの始めと作業の区切りに読む形を主な経路に書き直し、routine を任意の手段に位置づけ直した。コマンドリファレンスの `doctor` と `CHANGELOG.md` の未リリースの節に足した。

オーケストレーター本文（`.agents/specdojo-orchestrator.agent.md`）の「セッションの始めと終わり」に足す文の案（保護された設定のため executor は変更しない。反映はオーケストレーターが利用者の承認のもと feature ブランチで行う）:

- セッションの始めに `npx specdojo doctor` を流し、`[!!] inbox <project-id>` が出た project は `generated/pjr-inbox.md` を読む。
- 項目の close や run の終わりなど作業の区切りにも、`doctor` で受信箱の件数を見る。長いセッションで途中に届いた項目を見落とさないため。
- 読んだ項目は、優先度を決めて着手する、question を起票する、却下するのどれかにする。仕分けた項目は `register triage` で記録して受信箱から外す。

残課題: `npm test` は親の検証に任せる。上記の本文への反映は未実施。

- オーケストレーターの確認（2026-12-13）: `inboxDoctorChecks` が `register build` と同じ `collectRegisterInboxEntries` で数え、0 件の project を出さないこと、単体テストが項目あり・無し・仕分け済みの 3 つの場合を 1 つのテストで確かめていること、運用ガイド・コマンドリファレンス・CHANGELOG の差分、本文の文案（対応結果）を読んで確かめた。親の検証は通った。cli の develop へ --no-ff で取り込んだ（8f4e351）。本文への反映は、利用者の承認のもとオーケストレーターが別に行う。

## 6. 関連ドキュメント

- 親の項目: `PJR-9C2B`、依存: `PJR-ERGC`（登録簿の項目 ID）。
