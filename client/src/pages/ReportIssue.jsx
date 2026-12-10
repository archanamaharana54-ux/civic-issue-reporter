import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CircleCheck,
  TriangleAlert,
  Lightbulb,
  Trash2,
} from "lucide-react";
import Stepper from "../components/Stepper";
import useCurrentLocation from "../hooks/useCurrentLocation";
import { uploadImage, createIssue } from "../api/issues";

const STEPS = ["Upload Photo", "Detect", "Location", "Submit"];
const CATEGORIES = [
  { value: "pothole", label: "Pothole", icon: TriangleAlert },
  { value: "streetlight", label: "Streetlight", icon: Lightbulb },
  { value: "garbage", label: "Garbage", icon: Trash2 },
];
const MAX_SIZE = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export default function ReportIssue() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [accuracy, setAccuracy] = useState(null);
  const [address, setAddress] = useState("");
  const [ward, setWard] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const { error: geoError, loading: geoLoading, request } = useCurrentLocation();

  // Photo ka preview (memory mein temporary URL)
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview]
  );

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!TYPES.includes(f.type)) {
      return setError("Only JPG, PNG or WEBP images are allowed");
    }
    if (f.size > MAX_SIZE) {
      return setError("Image must be 5 MB or smaller");
    }
    setError("");
    setFile(f);
  };

  const useMyLocation = () =>
    request(({ latitude, longitude, accuracy: acc }) => {
      setLat(latitude);
      setLng(longitude);
      setAccuracy(acc);
    });

  const validate = (s) => {
    if (s === 0 && !file) return "Please add a photo of the issue";
    if (s === 1 && !category) return "Please choose what kind of issue this is";
    if (s === 2) {
      const la = Number(lat);
      const lo = Number(lng);
      if (
        lat === "" ||
        lng === "" ||
        Number.isNaN(la) ||
        Number.isNaN(lo) ||
        la < -90 ||
        la > 90 ||
        lo < -180 ||
        lo > 180
      ) {
        return "Please add a valid location (use current location or type coordinates)";
      }
    }
    return "";
  };

  const next = () => {
    const msg = validate(step);
    if (msg) return setError(msg);
    setError("");
    setStep(step + 1);
  };

  const back = () => {
    setError("");
    setStep(step - 1);
  };

  const submit = async () => {
    setError("");
    setSubmitting(true);
    try {
      const imageUrl = await uploadImage(file);
      const label = CATEGORIES.find((c) => c.value === category).label;
      const data = await createIssue({
        title: address.trim() ? `${label} near ${address.trim()}` : `${label} reported`,
        description: description.trim(),
        category,
        imageUrl,
        latitude: Number(lat),
        longitude: Number(lng),
        address: address.trim(),
        ward: ward.trim(),
      });
      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not submit the report. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(0);
    setFile(null);
    setDescription("");
    setCategory("");
    setLat("");
    setLng("");
    setAccuracy(null);
    setAddress("");
    setWard("");
    setError("");
    setResult(null);
  };

  // Submit ke baad ka screen
  if (result) {
    const issue = result.issue;
    return (
      <div className="mx-auto max-w-xl rounded-card bg-white p-8 text-center shadow-card">
        <CircleCheck className="mx-auto h-14 w-14 text-success-500" />
        <h1 className="mt-4 text-2xl font-bold text-navy-900">
          {result.merged ? "Added to an existing report" : "Report submitted"}
        </h1>
        <p className="mt-2 text-slate-600">
          {result.merged
            ? `Someone already reported this nearby, so your report was added to it. It now has ${issue.reportCount} reports.`
            : "Thank you! Your report is now visible to the municipal team."}
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Report ID: <b className="text-navy-900">{issue.reportId}</b>
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/dashboard"
            className="rounded-lg bg-navy-900 px-5 py-2.5 font-semibold text-white hover:bg-navy-800"
          >
            Go to Dashboard
          </Link>
          <button
            onClick={reset}
            className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-navy-900 hover:bg-slate-50"
          >
            Report another
          </button>
        </div>
      </div>
    );
  }

  const selected = CATEGORIES.find((c) => c.value === category);

  return (
    <div className="mx-auto max-w-3xl rounded-card bg-white p-6 shadow-card sm:p-8">
      <h1 className="text-xl font-bold text-navy-900">Report an Issue</h1>
      <div className="mt-6">
        <Stepper steps={STEPS} current={step} />
      </div>

      <div className="mt-8">
        {/* STEP 1: photo aur description */}
        {step === 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-brand-500/50 bg-blue-50/50 text-center hover:bg-blue-50">
              {preview ? (
                <img src={preview} alt="Selected issue" className="h-full max-h-64 w-full object-cover" />
              ) : (
                <div className="p-6">
                  <Camera className="mx-auto h-10 w-10 text-brand-500" />
                  <p className="mt-2 text-sm font-semibold text-brand-500">
                    Click to upload
                    <br />
                    or take a photo
                  </p>
                  <p className="mt-1 text-xs text-slate-500">JPG, PNG, WEBP (max 5 MB)</p>
                </div>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            <div>
              <label className="text-sm font-semibold text-navy-900">
                Issue Description <span className="font-normal text-slate-500">(Optional)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={300}
                rows={6}
                placeholder="Add more details..."
                className={`${inputClass} mt-2 resize-none`}
              />
            </div>
          </div>
        )}

        {/* STEP 2: category (abhi manual, baad mein AI) */}
        {step === 1 && (
          <div>
            <div className="grid gap-6 sm:grid-cols-2">
              {preview && (
                <img src={preview} alt="Selected issue" className="h-48 w-full rounded-xl object-cover" />
              )}
              <div>
                <p className="text-sm font-semibold text-navy-900">What kind of issue is this?</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {CATEGORIES.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setCategory(value)}
                      className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium ${
                        category === value
                          ? "border-brand-500 bg-blue-50 text-brand-500"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                      {label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  AI photo detection is coming soon. For now, please choose the category yourself.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: location */}
        {step === 2 && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={useMyLocation}
              disabled={geoLoading}
              className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-brand-500 hover:bg-blue-100 disabled:opacity-60"
            >
              <MapPin className="h-4 w-4" />
              {geoLoading ? "Getting location..." : "Use Current Location"}
            </button>
            {geoError && <p className="text-sm text-danger-500">{geoError}</p>}
            {accuracy !== null && (
              <p className="text-xs text-slate-500">
                Location accuracy about {accuracy} m. On a laptop this can be off, so you can correct the numbers below.
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-navy-900">Latitude</label>
                <input
                  type="number"
                  step="any"
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                  placeholder="20.2476"
                  className={`${inputClass} mt-1`}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-navy-900">Longitude</label>
                <input
                  type="number"
                  step="any"
                  value={lng}
                  onChange={(e) => setLng(e.target.value)}
                  placeholder="85.8333"
                  className={`${inputClass} mt-1`}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-navy-900">
                  Address / landmark <span className="font-normal text-slate-500">(Optional)</span>
                </label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  maxLength={100}
                  placeholder="BMC Road"
                  className={`${inputClass} mt-1`}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-navy-900">
                  Ward <span className="font-normal text-slate-500">(Optional)</span>
                </label>
                <input
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  maxLength={30}
                  placeholder="Ward 12"
                  className={`${inputClass} mt-1`}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: review aur submit */}
        {step === 3 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {preview && (
              <img src={preview} alt="Selected issue" className="h-48 w-full rounded-xl object-cover" />
            )}
            <div className="space-y-3 text-sm">
              <div className="rounded-xl bg-green-50 p-4">
                <div className="text-xs text-slate-500">Issue type</div>
                <div className="text-lg font-bold text-success-500">{selected?.label}</div>
              </div>
              <div className="rounded-xl bg-amber-50 p-4">
                <div className="text-xs text-slate-500">Location tagged</div>
                <div className="font-semibold text-navy-900">
                  {lat}, {lng}
                </div>
                {(address || ward) && (
                  <div className="text-slate-600">{[address, ward].filter(Boolean).join(", ")}</div>
                )}
              </div>
              {description && <p className="text-slate-600">{description}</p>}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-danger-500">{error}</div>
      )}

      <div className="mt-8 flex items-center justify-between">
        {step > 0 ? (
          <button
            onClick={back}
            disabled={submitting}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-60"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            onClick={next}
            className="flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-2.5 font-semibold text-white hover:bg-navy-800"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={submit}
            disabled={submitting}
            className="flex items-center gap-2 rounded-lg bg-success-500 px-6 py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Confirm & Submit"}
            {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  );
}