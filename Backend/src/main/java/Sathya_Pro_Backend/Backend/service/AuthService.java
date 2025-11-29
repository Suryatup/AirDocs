package Sathya_Pro_Backend.Backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import Sathya_Pro_Backend.Backend.model.User;
import Sathya_Pro_Backend.Backend.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public String login(String username, String password) {
        // Always normalize username to start with "@"
        if (!username.startsWith("@")) {
            username = "@" + username;
        }

        User user = userRepository.findByUsername(username);
        if (user != null) {
            if (user.getPassword().equals(password)) {
                return "Login success. Ref#: " + user.getCustRefNum();
            }
            return "Wrong password";
        }

        // If user does not exist, auto-create
        User newUser = new User();
        newUser.setUsername(username);
        newUser.setPassword(password);
        newUser.setProfilePic("https://randomuser.me/api/portraits/men/1.jpg");
        newUser.setCustRefNum(String.format("%02d", userRepository.count() + 1));
        userRepository.save(newUser);

        return "New user created. Ref#: " + newUser.getCustRefNum();
    }
}