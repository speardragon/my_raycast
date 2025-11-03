import { getPreferenceValues, LocalStorage } from "@raycast/api";
import { clearCache } from "../utils/cache";

interface Preferences {
  userId: string;
  workHoursPerDay?: string;
}

const STORAGE_KEY = {
  WORK_HOURS_PER_DAY: "workHoursPerDay",
} as const;

/**
 * 하루 근무 시간을 가져옵니다.
 * 설정값이 없거나 유효하지 않은 경우 기본값 8을 반환합니다.
 */
export const getWorkHoursPerDay = (): number => {
  const preferences = getPreferenceValues<Preferences>();
  const value = parseFloat(preferences.workHoursPerDay || "8");

  // 유효하지 않은 값이거나 0 이하인 경우 기본값 8 반환
  if (isNaN(value) || value <= 0) {
    return 8;
  }

  return value;
};

/**
 * 설정 변경을 확인하고 변경되었으면 캐시를 초기화합니다.
 * 앱 시작 시 한 번 호출해야 합니다.
 */
export const checkAndClearCacheOnPreferenceChange = async (): Promise<void> => {
  const currentWorkHours = getWorkHoursPerDay();
  const storedWorkHours = await LocalStorage.getItem<string>(STORAGE_KEY.WORK_HOURS_PER_DAY);

  // 저장된 값이 있고, 현재 값과 다르면 캐시 초기화
  if (storedWorkHours && storedWorkHours !== currentWorkHours.toString()) {
    clearCache();
  }

  // 현재 값을 저장
  await LocalStorage.setItem(STORAGE_KEY.WORK_HOURS_PER_DAY, currentWorkHours.toString());
};

export const HOURS_TO_MINUTES = 60;
