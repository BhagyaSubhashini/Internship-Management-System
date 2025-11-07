-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 17, 2025 at 12:14 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `temp01`
--

-- --------------------------------------------------------

--
-- Table structure for table `announcements`
--

CREATE TABLE `announcements` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `author_id` varchar(50) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL ON UPDATE current_timestamp(),
  `start_date` datetime NOT NULL,
  `end_date` datetime DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `attachment_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `comment` varchar(255) NOT NULL,
  `author` varchar(100) DEFAULT NULL,
  `date` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `education`
--

CREATE TABLE `education` (
  `id` int(11) NOT NULL,
  `userId` varchar(50) NOT NULL,
  `degree` varchar(255) NOT NULL DEFAULT 'NO DATA',
  `university` varchar(255) NOT NULL DEFAULT 'University of Colombo',
  `department` varchar(100) NOT NULL DEFAULT 'NO DATA',
  `startYear` date NOT NULL DEFAULT '2000-01-01',
  `endYear` date NOT NULL DEFAULT '2000-01-01',
  `gpaPercentage` varchar(50) NOT NULL DEFAULT 'NO DATA',
  `certificationsCourses` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `education`
--

INSERT INTO `education` (`id`, `userId`, `degree`, `university`, `department`, `startYear`, `endYear`, `gpaPercentage`, `certificationsCourses`) VALUES
(5, '2022T01245', 'xxxxxxxxxxxxxxxx', 'dsds', 'ds', '0000-00-00', '0000-00-00', '442', 'daa');

-- --------------------------------------------------------

--
-- Table structure for table `intern`
--

CREATE TABLE `intern` (
  `id` int(11) NOT NULL,
  `userId` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(25) NOT NULL,
  `name` varchar(100) DEFAULT 'not updated',
  `email` varchar(100) DEFAULT 'not updated',
  `bio` text DEFAULT 'not updated',
  `profile_pic` varchar(255) DEFAULT 'not updated',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `phone_number` varchar(20) DEFAULT 'Not provided',
  `date_of_birth` date DEFAULT NULL,
  `gender` enum('Male','Female','Other','Not provided') DEFAULT 'Not provided',
  `nationality` varchar(100) DEFAULT 'Not provided',
  `address` text DEFAULT 'Not provided',
  `city` varchar(100) DEFAULT 'Not provided',
  `state_province` varchar(100) DEFAULT 'Not provided',
  `languages_spoken` varchar(255) DEFAULT 'Not provided'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `intern`
--

INSERT INTO `intern` (`id`, `userId`, `password`, `role`, `name`, `email`, `bio`, `profile_pic`, `created_at`, `phone_number`, `date_of_birth`, `gender`, `nationality`, `address`, `city`, `state_province`, `languages_spoken`) VALUES
(17, '2022T01245', '$2a$10$0fQKp0gBt0SlSzlQt0U2c.yCTISkIN7.izD8Nl9MXgL3nII5G2K.e', 'intern', 'Chamindu Irosh Ruwanwella ', 'chamindu2002@gmail.com', 'Passionate and results-driven software engineer with expertise in full-stack development, problem-solving, and creating scalable web applications. Skilled in JavaScript, React, Node.js, and database management. Known for collaborative team work and delivering high-quality solutions that meet client needs and enhance user experiences.', 'https://cdni.iconscout.com/illustration/premium/thumb/male-user-image-illustration-download-in-svg-png-gif-file-formats--person-picture-profile-business-pack-illustrations-6515860.png?f=webp', '2025-02-14 07:07:29', '070 458 6687', '0000-00-00', 'Female', 'Sinhala', 'No 21,ragayekotasa,anuruddhagma,karandeniyaa', 'Karandeniya', 'North Western', 'SINHALA'),
(21, '2022T01232', '$2a$10$du0JJEdgPz3kL/g.JAWWg.nZL1tBsSsp4JJgybgvjitI/lcHjPeBm', 'non-intern', 'chamindu irosh', 'chaminduirosh700@gmail.com', 'not updated', 'not updated', '2025-02-14 10:04:49', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(26, 'zzz', '$2a$10$YFQq3mzHZdsFG6idvoLPdOinLT01GAdKrhI69Wdo0ItR1o8SK./JW', 'non-intern', 'yasiru dineth', 'chaminduirosh777@gmail.com', 'not updated', 'not updated', '2025-02-15 06:11:57', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(31, '2022T0041', '$2a$10$unewc4Cx/ZTyDY67aUhne.D6xc53XTUpGQvE8ElGViDBK3aJZXnoO', 'non-intern', 'not updated', 'not updated', 'not updated', 'not updated', '2025-02-16 04:55:24', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(33, '2022T0124', '$2a$10$3up/61t1fOqJHC/KbE.P/OKrdBiK38RrZFjtPBa156sYlw/nR488S', 'intern', 'chamindu Irosh Ruwanwella ', 'not updated', 'not updated', 'not updated', '2025-02-16 07:45:02', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(34, '2022T2000', '$2a$10$k/DjSQWDviQDBARd176JCuoWR8RyEMN5W2Ro/e/KVks5uarjD/Bay', 'intern', '000', 'not updated', 'not updated', 'not updated', '2025-02-16 07:46:07', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(35, '2022T1000', '$2a$10$gd4bTwXcmmSOvftk9VeXQ.ExnS1trzr1rAMqUSg18aOO4HR9DDJ5G', 'intern', 'not updated', 'not updated', 'not updated', 'not updated', '2025-02-16 07:46:59', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(36, '2022T1111', '$2a$10$RzYfq2b4VAjgKw4gLqgnQunO.Qb7s4yCNqzVSRTC4gLL9ySCnp8CS', 'intern', '111', 'not updated', 'not updated', 'not updated', '2025-02-16 07:47:22', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(37, '2022T0000', '$2a$10$IHWcT1oZ3GaC6S.4fdPWuuC7NuhzA7eM4BeWbeA26qE64nRrocD66', 'intern', 'not updated', 'not updated', 'not updated', 'not updated', '2025-02-16 08:20:01', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided'),
(38, '2022T01572', '$2a$10$Tcsbsjt6y97g1xp0ps7R8u9h7HoKNcAzttO9z9YVCCfy9dVfK1ouy', 'intern', 'chamindu Irosh Ruwanwella ', 'Chaminduirosh2002@gmail.com', 'There are many complex contexts and use cases when it comes to accessibility, such as users with low vision who need a high color contrast ratio to see UI. There are some great tools and resources to learn from and work on these issues out there. Here are a few reads we recommend', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-4R_fpztdmOHUJLJ67u336aTs5Etqm9nlC57feSV7-mqOOVRYZkXKHsI&s', '2025-02-16 17:54:43', '070 458 6t687', '2025-02-16', 'Male', 'Sinhala', 'XXXXXXXXXXXXXXXX', 'XXXXXXXXXXXXXXXX', 'Southern', 'SINHALA'),
(39, '2022T01598', '$2a$10$CcXVARnKKHGJnWyRmUTLn.ilaPvCImqiOKcpVAnhafZETKbYjGBQS', 'intern', 'CHAJSHJKLKL,LK', 'not updated', 'not updated', 'not updated', '2025-02-17 07:15:20', 'Not provided', NULL, 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided', 'Not provided');

-- --------------------------------------------------------

--
-- Table structure for table `internprofile`
--

CREATE TABLE `internprofile` (
  `id` int(11) NOT NULL,
  `userid` int(11) NOT NULL,
  `fullname` varchar(255) NOT NULL,
  `bio` text DEFAULT NULL,
  `profilepicture` varchar(255) DEFAULT NULL,
  `createdat` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `internprofile`
--

INSERT INTO `internprofile` (`id`, `userid`, `fullname`, `bio`, `profilepicture`, `createdat`) VALUES
(37, 2022, 'John Doe', 'Software Engineer | Passionate about AI', 'john_doe.jpg', '2025-02-13 03:45:17');

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `author` varchar(100) DEFAULT NULL,
  `date` datetime DEFAULT current_timestamp(),
  `likes` int(11) DEFAULT 0,
  `comments` int(11) DEFAULT 0,
  `comments_count` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `content`, `category`, `author`, `date`, `likes`, `comments`, `comments_count`) VALUES
(1, 'How to prepare for technical interviews?', 'Share your experience and tips for technical interview preparation...', 'Interview Tips', 'John Doe', '2025-02-15 21:36:21', 5, 5, 0),
(5, 'Download the perfect profile pictures. Find over 100+ of the best free profile images. Free for commercial use ✓ No attribution required ✓ Copyright-free.', 'Download the perfect profile pictures. Find over 100+ of the best free profile images. Free for commercial use ✓ No attribution required ✓ Copyright-free.Download the perfect profile pictures. Find over 100+ of the best free profile images. Free for commercial use ✓ No attribution required ✓ Copyright-free.Download the perfect profile pictures. Find over 100+ of the best free profile images. Free for commercial use ✓ No attribution required ✓ Copyright-free.', 'Company Culture', 'CurrentUser', '2025-02-15 23:01:31', 0, 13, 0);

-- --------------------------------------------------------

--
-- Table structure for table `professional_details`
--

CREATE TABLE `professional_details` (
  `id` int(11) NOT NULL,
  `userId` varchar(11) NOT NULL,
  `companyName` varchar(255) DEFAULT NULL,
  `roleJobTitle` varchar(255) DEFAULT NULL,
  `startDate` date DEFAULT NULL,
  `endDate` date DEFAULT NULL,
  `internshipType` varchar(100) DEFAULT NULL,
  `workLocation` varchar(100) DEFAULT NULL,
  `currentSalary` varchar(100) DEFAULT NULL,
  `previousEmployers` text DEFAULT NULL,
  `yearsOfExperience` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `professional_details`
--

INSERT INTO `professional_details` (`id`, `userId`, `companyName`, `roleJobTitle`, `startDate`, `endDate`, `internshipType`, `workLocation`, `currentSalary`, `previousEmployers`, `yearsOfExperience`) VALUES
(6, '2022T01245', '2022T2000', 'Software Engineer ', '2025-02-16', '2025-02-16', 'QQQQQQQ', 'QQQQQQQQQQ', 'QQQQQ', 'QQQQQQQQQ', 'QQQQQQQQQQ'),
(40, '2022T0124', 'LOLC asasad', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(41, '2022T2000', '000', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(42, '2022T1111', '111', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(43, '2022T0000', '000', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(45, '2022T01572', 'IFS', 'Software Engineer ', '2024-06-13', '2025-02-15', 'Associate Software Engineer ', 'Maharagama', '12000', 'xxxxxxxxxxxxxxxxxx', '1 years');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` int(11) NOT NULL,
  `userId` varchar(50) NOT NULL,
  `projectTitle` varchar(255) DEFAULT NULL,
  `projectDescription` text DEFAULT NULL,
  `technologiesUsed` text DEFAULT NULL,
  `projectStartDate` date DEFAULT NULL,
  `projectEndDate` date DEFAULT NULL,
  `projectRole` varchar(255) DEFAULT NULL,
  `projectOutcome` text DEFAULT NULL,
  `projectFile` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `userId`, `projectTitle`, `projectDescription`, `technologiesUsed`, `projectStartDate`, `projectEndDate`, `projectRole`, `projectOutcome`, `projectFile`) VALUES
(1, '2022T01245', 'AI Web App', 'A web application using AI to analyze data', 'JavaScript, Node.js, Python', '2023-01-01', '2023-06-30', 'Frontend Developer', 'Successfully developed and deployed the app', 'ai_web_app.zip');

-- --------------------------------------------------------

--
-- Table structure for table `resources`
--

CREATE TABLE `resources` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `file_url` varchar(255) NOT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `resources`
--

INSERT INTO `resources` (`id`, `name`, `description`, `file_url`, `uploaded_at`) VALUES
(1, 'Professional  Cv Template', 'You Can Use This', 'https://drive.google.com/uc?export=download&id=1sOsbH6ZxRtJWrbOBWLN0NcaStH1Q7AzH', '2025-02-16 13:45:02'),
(2, 'Daily log sheets', 'This is a sample daily log sheets.', 'https://drive.google.com/uc?export=download&id=1nYdZCy4sqnuZR3dHME5n_HT0w73LU5fM', '2025-02-16 13:45:02');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','coordinator') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `created_at`) VALUES
(8, 'aaa@gmail.com', '$2b$10$bVYdYXQ.89yWmfvOLtSENOWU1CMt9q.cZjUHnNKwHWoWF22uijooO', 'coordinator', '2025-02-12 05:05:10'),
(10, 'kamal@example.com', '$2b$10$CeEHvztZdUmwiVWSbwLOoOp2HxDdPXbdvPbwy1KcC13WSaiPcT.MW', 'coordinator', '2025-02-12 05:08:56'),
(11, 'bbb@gmail.com', '$2b$10$jq.1q4hxdWwazKvEc9WyBesSjyCsLaUhOhdrjXSbtyRVh903rWSTW', 'coordinator', '2025-02-12 05:10:34'),
(18, 'Chaminduirosh2002@gmail.com', '$2b$10$.Rlq/hSfIgVpd.ieec6H4OSnWIcP4cWeOw7W7Bwk3j6em4nQcUh/W', 'admin', '2025-02-15 18:41:04');

-- --------------------------------------------------------

--
-- Table structure for table `userss`
--

CREATE TABLE `userss` (
  `id` int(11) NOT NULL,
  `profilePhoto` varchar(255) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `fullName` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phoneNumber` varchar(20) DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `gender` varchar(50) DEFAULT NULL,
  `nationality` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `stateProvince` varchar(100) DEFAULT NULL,
  `languagesSpoken` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `announcements`
--
ALTER TABLE `announcements`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_id` (`post_id`);

--
-- Indexes for table `education`
--
ALTER TABLE `education`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `intern`
--
ALTER TABLE `intern`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `userId` (`userId`);

--
-- Indexes for table `internprofile`
--
ALTER TABLE `internprofile`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_intern_user` (`userid`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `professional_details`
--
ALTER TABLE `professional_details`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_userId` (`userId`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_intern_userId` (`userId`);

--
-- Indexes for table `resources`
--
ALTER TABLE `resources`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `userss`
--
ALTER TABLE `userss`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `announcements`
--
ALTER TABLE `announcements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `education`
--
ALTER TABLE `education`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `intern`
--
ALTER TABLE `intern`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `internprofile`
--
ALTER TABLE `internprofile`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `professional_details`
--
ALTER TABLE `professional_details`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `resources`
--
ALTER TABLE `resources`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `userss`
--
ALTER TABLE `userss`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `education`
--
ALTER TABLE `education`
  ADD CONSTRAINT `education_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `intern` (`userId`) ON DELETE CASCADE;

--
-- Constraints for table `professional_details`
--
ALTER TABLE `professional_details`
  ADD CONSTRAINT `professional_details_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `intern` (`userId`) ON DELETE CASCADE;

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `fk_intern_userId` FOREIGN KEY (`userId`) REFERENCES `intern` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
