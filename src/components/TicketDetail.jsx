import { useState } from "react";
import { Bold, Italic, Underline, Code, Link, Paperclip, Smile } from "lucide-react";

export default function TicketDetail() {
  const [tab, setTab] = useState("public");

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#f3f6fb]">
      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6 pb-6 border-b">
          <div>
            <h1 className="text-2xl font-semibold mb-2">
              Laudantium neque veritatis
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <span className="text-blue-600 font-semibold">OPS-102</span>
                <span>|</span>
                <span>(100068951B)</span>
              </span>
              <span>Created 11/14/22 12:32 PST</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm text-gray-600 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors">✉️</button>
            <button className="px-4 py-2 text-sm text-gray-600 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors">👁️ 2</button>
            <button className="px-4 py-2 text-sm text-gray-600 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors">⋯</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("public")}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${
              tab === "public"
                ? "bg-blue-600 text-white"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            Public Reply
          </button>
          <button
            onClick={() => setTab("private")}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${
              tab === "private"
                ? "bg-blue-600 text-white"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            Private Comment
          </button>
        </div>

        {/* Reply Recipient */}
        {tab === "public" && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="text-gray-600">To</span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-gradient-to-r from-red-300 to-pink-300"></span>
              <span>Allison Westervert &lt;cwestervett@gmail.com&gt;</span>
              <button className="ml-1 w-5 h-5 flex items-center justify-center rounded bg-gray-100 border border-gray-200 text-gray-600 hover:bg-gray-200 transition-colors">✕</button>
            </span>
          </div>
        )}

        {/* Rich Text Editor */}
        <div className="border rounded-lg mb-6 overflow-hidden">
          <div className="bg-white border-b p-3 flex gap-1">
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Bold">
              <Bold size={16} />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Italic">
              <Italic size={16} />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Underline">
              <Underline size={16} />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Code">
              <Code size={16} />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Link">
              <Link size={16} />
            </button>
            <div className="border-l border-gray-300 mx-1"></div>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Attachment">
              <Paperclip size={16} />
            </button>
            <button className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 text-gray-600" title="Emoji">
              <Smile size={16} />
            </button>
          </div>
          <textarea
            placeholder="Add a reply..."
            className="w-full p-4 resize-none outline-none bg-white"
            rows="5"
          />
        </div>

        {/* Comments */}
        <div className="space-y-6">
          <Comment
            author="Allie Harmon"
            email="To Danny Anacher <danny@capacity.com>"
            date="Feb 9, 2022 10:31 AM"
            content="Ex beatae aliquid mollitia. Enim doloremque molestiae voluptatem recusandae. Maxime beatae nostrum ut. Deserunt totam aut nihil quo beatae."
            attachments={[{ name: "Screen_shot.png", date: "16 Jun 2022, 1:30 PM" }]}
          />
          <Comment
            author="Allie Harmon"
            email="To Danny Anacher <danny@capacity.com>"
            date="Feb 9, 2022 10:31 AM"
            content="Dolorem similique et aliquid illum dolor. Vel quo magnam."
          />
        </div>
      </div>
    </div>
  );
}

function Comment({ author, email, date, content, attachments }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-300 to-pink-300 flex-shrink-0"></div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">{author}</span>
          <span className="text-gray-500 text-xs">{email}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1 mb-3">{date}</div>
        <p className="text-sm text-gray-700 leading-relaxed">{content}</p>
        {attachments && attachments.length > 0 && (
          <div className="flex gap-2 mt-3">
            {attachments.map((att, i) => (
              <div key={i} className="bg-gray-50 border rounded px-3 py-2 text-xs text-gray-700">
                <div>{att.name}</div>
                <div className="text-gray-500">{att.date}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
