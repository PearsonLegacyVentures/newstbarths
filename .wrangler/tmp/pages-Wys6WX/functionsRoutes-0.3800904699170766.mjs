import { onRequestPost as __api_booking_request_js_onRequestPost } from "/home/claude/islands/newstbarths/functions/api/booking-request.js"

export const routes = [
    {
      routePath: "/api/booking-request",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_booking_request_js_onRequestPost],
    },
  ]