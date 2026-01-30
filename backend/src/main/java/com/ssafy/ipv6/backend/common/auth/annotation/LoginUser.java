package com.ssafy.ipv6.backend.common.auth.annotation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/*
 * 1. @Target
 * - 어노테이션이 어디에 적용될 수 있는지를 지정함.
 * - ElemetType.PARAMETER : 메서드의 매개변수에만 붙을 수 있음.
 *
 * 2. @Retention
 * - 어노테이션의 정보가 언제까지 유지될 것인지를 지정함
 * - RetentionPolicy.RUNTIME : 컴파일 후에서 JVM에 의해 어노테이션 정보가 유지됨.
 *                             런타임 시점에 리플렉션을 통해 이정보를 읽고 활용할 수 있음.
 *
 */

@Target(ElementType.PARAMETER)
@Retention(RetentionPolicy.RUNTIME)
public @interface LoginUser {
}
