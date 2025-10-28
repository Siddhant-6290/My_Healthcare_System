//package com.example.demo.dto;
//
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import com.example.demo.model.Role;
//
//@Data
//@AllArgsConstructor
//public class LoginResponse {
//    private int userId;
//    private String username;
//    private Role role;
//    private String message;
//}


package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import com.example.demo.model.Role;

@Data
@AllArgsConstructor
public class LoginResponse {
    private int userId;      // ← Make sure this field exists
    private String username;
    private Role role;
    private String message;
}