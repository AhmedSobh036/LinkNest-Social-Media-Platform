import { Message } from "@/types/message";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { User } from "@/types/user";
import Link from "next/link"

interface ChatMessageProps {
  message: Message;
  isCurrentUser: boolean;
  user: User | null;
}

// This Display a message to the chat
export default function ChatMessage({ message, isCurrentUser, user }: ChatMessageProps) {
  const isCall = message.isCallMsg;

  return (
    <div className={`flex items-start space-x-4 ${isCurrentUser ? "justify-end ml-auto" : "justify-start"}`}>
      {/* Left-Side Messages (Friend) */}
      {!isCurrentUser && !isCall && (
        <div className="flex items-start space-x-4 bg-gray-100 dark:bg-dark-400 rounded-lg p-2 max-w-[800px] shadow-lg dark:shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 transform-gpu">
          <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.image || "/defaultProfilePic.png"} alt="User Avatar" />
              <AvatarFallback className="dark:text-customWhite-100">{message.sender.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>

          <div className="flex flex-col space-y-1">
            <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
              <div className="flex items-center space-x-2">
                <span className="text-black dark:text-customWhite-100 font-semibold">{message.sender}</span>
                <span className="text-xs text-gray-500 dark:text-gray-300">{message.date}</span>
              </div>
            </Link>
            {message.replyTo && (
              <div className="text-xs p-2 border-l-4 border-gray-300 bg-gray-50 rounded mb-1">
                <p className="font-medium text-gray-600">
                  Replying to {message.replyTo.sender}
                </p>
                <p className="truncate text-gray-500 italic">{message.replyTo.message}</p>
              </div>
            )}
            <p className="text-black-600 dark:text-customWhite-300 text-sm break-all">{message.message}</p>
          </div>
        </div>
      )}

      {/* Left-Side Call Messages (Friend) */}
      {!isCurrentUser && isCall && (
        <div className="flex items-start space-x-4 bg-yellow-100 dark:bg-yellow-500 rounded-lg p-2 max-w-full shadow-lg dark:shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 transform-gpu">
          <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.image || "/defaultProfilePic.png"} alt="User Avatar" />
              <AvatarFallback className="dark:text-customWhite-100">{message.sender.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>

          <div className="flex flex-col space-y-1">
            <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
              <div className="flex items-center space-x-2">
                <span className="text-black dark:text-customWhite-200 font-semibold">{message.sender}</span>
                <span className="text-xs text-gray-500 dark:text-gray-700">{message.date}</span>
              </div>
            </Link>
            <p className="text-black-600 dark:text-customWhite-100 text-sm">{message.message}</p>
          </div>
        </div>
      )}

      {/* Right-Side Messages (Current User) */}
      {isCurrentUser && !isCall && (
        <div className="flex flex-col bg-blue-100 dark:bg-blue-700 rounded-lg p-3 max-w-[800px] shadow-lg dark:shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 transform-gpu ml-auto">
          <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
            <div className="flex items-center justify-end space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-300">{message.date}</span>
              <span className="text-black dark:text-customWhite-100 font-semibold">{message.sender}</span>
              <Avatar className="w-10 h-10">
                <AvatarImage src={user?.image || "/defaultProfilePic.png"} alt="User Avatar" />
                <AvatarFallback className="dark:text-customWhite-100">{message.sender.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
          </Link>
          {message.replyTo && (
            <div className="text-xs p-2 border-l-4 border-gray-300 bg-gray-50 rounded mb-1">
              <p className="font-medium text-gray-600">
                Replying to {message.replyTo.sender}
              </p>
              <p className="truncate text-gray-500 italic">{message.replyTo.message}</p>
            </div>
          )}
          <p className="text-black-600 dark:text-customWhite-300 text-sm break-all">{message.message}</p>
        </div>
      )}

      {/* Right-Side Call Messages (Current User) */}
      {isCurrentUser && isCall && (
        <div className="flex items-start space-x-4 bg-yellow-100 dark:bg-yellow-600 rounded-lg p-2 max-w-full shadow-lg dark:shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 transform-gpu ml-auto">
          <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.image || "/defaultProfilePic.png"} alt="User Avatar" />
              <AvatarFallback>{message.sender.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>

          <div className="flex flex-col space-y-1">
            <Link key={message.sender} href={`/profile/${encodeURIComponent(message.sender)}`}>
              <div className="flex items-center space-x-2">
                <span className="text-black dark:text-customWhite-200 font-semibold">{message.sender}</span>
                <span className="text-xs text-gray-500 dark:text-gray-700">{message.date}</span>
              </div>
            </Link>
            <p className="text-black-600 dark:text-customWhite-100 text-sm">{message.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}