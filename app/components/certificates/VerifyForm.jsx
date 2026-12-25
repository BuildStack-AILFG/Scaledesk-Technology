/** Plain GET form: works without JavaScript. /verify redirects to /verify/<code>. */
export default function VerifyForm({ defaultValue = "" }) {
  return (
    <form action="/verify" className="flex flex-col gap-3 sm:flex-row">
      <label className="flex-1">
        <span className="sr-only">Verification code</span>
        <input
          name="code"
          required
          maxLength={20}
          defaultValue={defaultValue}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="ABCDE-FGHJK"
          className="w-full rounded-xl border border-sd-line-strong bg-white px-5 py-3.5 text-[17px] uppercase tracking-[0.12em] text-sd-ink outline-none placeholder:text-sd-faint focus:border-sd-blue focus:ring-2 focus:ring-sd-blue/20"
        />
      </label>
      <button type="submit" className="sd-btn sd-btn-primary justify-center">
        Verify
      </button>
    </form>
  );
}
