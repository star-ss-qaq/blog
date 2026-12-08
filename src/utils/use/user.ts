import type { LoginInfo, initWeb } from "@thestarweb/star-web-user-center-sdk";
import { inject, ShallowRef } from "vue";

export function useUser() {
	return inject<ShallowRef<LoginInfo>>("user");
}
export function useUserHandle() {
	return inject<ReturnType<typeof initWeb> | undefined>("user-handle");
}
