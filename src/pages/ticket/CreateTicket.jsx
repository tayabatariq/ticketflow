import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { createTicket, getApprovedVendors } from "../../services/ticketService.js";
import { toast } from "react-hot-toast";

const CreateTicket = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    vendorId: "",
    priority: "medium",
  });
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [vendorLoading, setVendorLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    getApprovedVendors()
      .then((res) => setVendors(res.data.vendors))
      .catch(() => toast.error("Failed to load companies"))
      .finally(() => setVendorLoading(false));
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (selected.size > 5 * 1024 * 1024) {
      return toast.error("File must be less than 5MB!");
    }

    setFile(selected);

    if (selected.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setFilePreview(e.target.result);
      reader.readAsDataURL(selected);
    } else {
      setFilePreview(null);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.vendorId) return toast.error("Please select a company!");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("vendorId", formData.vendorId);
    data.append("priority", formData.priority);
    if (file) data.append("attachment", file);

    setLoading(true);
    try {
      await createTicket(data);
      toast.success("Ticket submitted successfully!");
      navigate("/tickets");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const priorityConfig = {
    low: {
      label: "Low",
      desc: "Minor issue, not urgent",
      color: "border-gray-300 bg-gray-50 text-gray-600",
      active: "border-gray-500 bg-gray-500 text-white",
    },
    medium: {
      label: "Medium",
      desc: "Needs attention soon",
      color: "border-orange-300 bg-orange-50 text-orange-600",
      active: "border-orange-500 bg-orange-500 text-white",
    },
    high: {
      label: "High",
      desc: "Critical, urgent issue",
      color: "border-red-300 bg-red-50 text-red-600",
      active: "border-red-500 bg-red-500 text-white",
    },
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Create New Ticket</h1>
        <p className="text-gray-500 mt-1">
          Describe your issue and we'll connect you with the right support team
        </p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

          {/* Form Header */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-800">Support Request Form</p>
              <p className="text-sm text-gray-400">Fill in the details below</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Issue Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="Brief summary of your issue"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-gray-50 focus:bg-white transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={5}
                placeholder="Please describe your issue in detail. Include any error messages, steps to reproduce, or relevant information..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none bg-gray-50 focus:bg-white transition"
              />
              <p className="text-xs text-gray-400 mt-1">
                {formData.description.length} characters
              </p>
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Company <span className="text-red-500">*</span>
              </label>
              {vendorLoading ? (
                <div className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-400">Loading companies...</span>
                </div>
              ) : vendors.length === 0 ? (
                <div className="w-full px-4 py-3 border border-red-200 rounded-xl bg-red-50">
                  <p className="text-sm text-red-500">No approved companies available</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {vendors.map((vendor) => (
                    <div
                      key={vendor._id}
                      onClick={() => setFormData({ ...formData, vendorId: vendor._id })}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${
                        formData.vendorId === vendor._id
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        formData.vendorId === vendor._id
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {vendor.companyName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium text-sm ${
                          formData.vendorId === vendor._id ? "text-indigo-700" : "text-gray-700"
                        }`}>
                          {vendor.companyName}
                        </p>
                        <p className="text-xs text-gray-400">{vendor.email}</p>
                      </div>
                      {formData.vendorId === vendor._id && (
                        <div className="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.entries(priorityConfig).map(([key, config]) => (
                  <div
                    key={key}
                    onClick={() => setFormData({ ...formData, priority: key })}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition text-center ${
                      formData.priority === key ? config.active : config.color
                    }`}
                  >
                    <p className="font-semibold text-sm">{config.label}</p>
                    <p className={`text-xs mt-1 ${formData.priority === key ? "opacity-80" : "opacity-70"}`}>
                      {config.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Attachment <span className="text-gray-400 font-normal">(Optional)</span>
              </label>

              {!file ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-indigo-300 hover:bg-indigo-50/30 transition cursor-pointer"
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-600">
                    Click to upload a file
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PNG, JPG, WebP, PDF — Max 5MB
                  </p>
                </div>
              ) : (
                <div className="border-2 border-indigo-200 bg-indigo-50 rounded-xl p-4">
                  <div className="flex items-center gap-4">

                    {/* Preview */}
                    {filePreview ? (
                      <img
                        src={filePreview}
                        alt="Preview"
                        className="w-16 h-16 rounded-lg object-cover border border-indigo-200"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                      <p className="text-xs text-indigo-600 mt-1 font-medium">
                        Ready to upload
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-500 rounded-lg flex items-center justify-center transition shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !formData.vendorId}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Submit Ticket
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">
                Our support team will respond as soon as possible
              </p>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CreateTicket;