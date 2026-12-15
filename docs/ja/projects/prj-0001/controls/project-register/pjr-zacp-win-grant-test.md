---
specdojo:
  id: prj-0001:pjr-zacp-win-grant-test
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
  registered_at: "2026-12-15T13:09:02Z"
  due_on: "2026-12-15"
  completed_at: "2026-12-15T13:35:44Z"
  conclusion: "grant.test.ts で platformSpawn を platform に依らず包み直さない形へ差し替え、Windows でも偽の実行役が --version・--help を読めるようにした（cli ed71554、テストだけ）。Windows での通過は PR #5 の CI で確かめる"
  derived_from:
    - PJR-B4BP
---

# PJR-ZACP coordinator grant のテストを Windows の起動の包み直しでも通るように直す

## 1. 概要

0.18.0 の公開の CI（Windows）で grant.test.ts の 2 件が落ちた。cmd.exe に包み直された引数を偽の実行役が読めず版が分からないとして止まるため、テストを直す

## 2. 入力

- 2026-12-15、publish.mjs の PR #5 の必須チェック Onboarding / windows-git-bash が失敗。indie が案 A（todo を起票して exec run で直す）を選んだ

## 3. 完了条件

- `tests/src/coordinator/grant.test.ts` の `delegateExternalRegisterUpdate (PJR-4H83)` のテストが、Windows（CI の Onboarding / windows-git-bash）でも通る。原因は、製品のコードが相手の `specdojo` の起動を `platformSpawn` で Windows の起動用のファイル（`npx.cmd` など）を `cmd.exe /d /s /c "…"` に包み直すため、テストの偽の実行役が引数の並びから `--version`・`--help` を見つけられず、版が分からないとして止まること（失敗の記録: <https://github.com/specdojo/specdojo-cli/actions/runs/49544172239/job/152540950295>）。
- 直すのはテストだけで、製品のコード（`src/register/external-project.ts`・`src/shared/platform-spawn.ts`）は変えない。直し方は、テストの中で platform を Linux 相当に固定する（`platformSpawn` を包み直さないものに差し替える、または同じ効果のある方法）か、偽の実行役が包まれた引数（1 つの文字列）も読めるようにする。最後の呼び出しの引数を確かめる期待値が、どちらの platform でも成り立つようにする。
- 同じ形（偽の実行役が `args.includes(...)` で引数を読む）で、Windows で同じように落ちるテストがほかにあれば、同じく直す。見つけた範囲を対応結果に書く。
- 手元（Linux）で `tests/src/coordinator/grant.test.ts` が通る。Windows で通るかは CI で確かめるため、対応結果にその旨を書く。
- 0.18.0 の公開を止めている直しのため、CHANGELOG に書く事項は「なし」とする。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                                            | 担当 | 状態 | メモ                        |
| --- | --------------------------------------------------------------- | ---- | ---- | --------------------------- |
| 1   | `grant.test.ts` で `platformSpawn` を包み直さない形に差し替える | DEV  | done | 製品のコードは変更なし      |
| 2   | 同じ形で落ちるテストがほかにないか探す                          | DEV  | done | 該当は `grant.test.ts` のみ |

## 5. 対応結果

- `cli:tests/src/coordinator/grant.test.ts` に `vi.mock` を足し、`platformSpawn` を platform に依らず包み直さない形へ固定した。偽の実行役が `--version`・`--help` を読め、最後の呼び出しの引数の期待値も両 platform で成り立つ。製品のコードは変えていない。
- 同じ形（偽の実行役が `args.includes("--version")` / `args.includes("--help")` で引数を読む）は `cli` の `tests` を検索し、`grant.test.ts` のみだった。
- 手元（Linux）で `grant.test.ts` の 15 件が通った。Windows で通るかは CI（Onboarding / windows-git-bash）で確かめる。
- CHANGELOG に書く事項は「なし」。

## 6. 関連ドキュメント

- 上位の登録簿: `prj-0001:pjr-index`
