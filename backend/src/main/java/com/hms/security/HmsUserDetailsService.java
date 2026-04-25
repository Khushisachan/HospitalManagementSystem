package com.hms.security;

import com.hms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

/**
 * HmsUserDetailsService - tells Spring Security how to load a user from the database.
 * Spring Security calls loadUserByUsername() during authentication.
 */
@Service
@RequiredArgsConstructor
public class HmsUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }
}
