package com.ssafy.ipv6.backend.common.validation;

public final class ValidationPatterns {

  public static final String EMAIL_PATTERN = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$";
  public static final String EMAIL_MESSAGE = "이메일 형식이 올바르지 않습니다.";
  public static final String PHONE_NUMBER_PATTERN = "^01([0|1|6|7|8|9])-?([0-9]{4})-?([0-9]{4})$";
  public static final String PHONE_NUMBER_MESSAGE = "올바른 전화번호 형식이 아닙니다.";

  private ValidationPatterns() {}
}
