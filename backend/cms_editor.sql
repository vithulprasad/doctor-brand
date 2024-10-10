-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 11, 2023 at 11:34 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cms_editor`
--

-- --------------------------------------------------------

--
-- Table structure for table `pages`
--

CREATE TABLE `pages` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `data` text NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pages`
--

INSERT INTO `pages` (`id`, `name`, `slug`, `data`, `status`, `created_at`, `updated_at`) VALUES
(1, 'fsdfds', 'fsdfds', '<body><div class=\"gjs-row\" id=\"is86\"><div class=\"gjs-cell\"><div class=\"gjs-row\" id=\"i19j\"><div class=\"gjs-cell\"></div><div class=\"gjs-cell\"></div></div></div></div></body><style>* { box-sizing: border-box; } body {margin: 0;}.gjs-row{display:table;padding-top:10px;padding-right:10px;padding-bottom:10px;padding-left:10px;width:100%;}.gjs-cell{width:8%;display:table-cell;height:75px;}@media (max-width: 768px){.gjs-cell{width:100%;display:block;}}</style>', 1, '2023-12-08 09:44:27', '2023-12-08 09:44:27'),
(2, 'HelloWorld', 'HelloWorld', '<body><div class=\"gjs-row\" id=\"i98i\"><div class=\"gjs-cell\"></div><div class=\"gjs-cell\"></div><div class=\"gjs-cell\"></div></div></body><style>* { box-sizing: border-box; } body {margin: 0;}.gjs-row{display:table;padding-top:10px;padding-right:10px;padding-bottom:10px;padding-left:10px;width:100%;}.gjs-cell{width:8%;display:table-cell;height:75px;}@media (max-width: 768px){.gjs-cell{width:100%;display:block;}}</style>', 1, '2023-12-08 09:51:46', '2023-12-08 09:51:46'),
(3, 'Test', 'Test', '<body><div class=\"gjs-row\" id=\"i7hr\"><div class=\"gjs-cell\" id=\"i2ny\"></div><div class=\"gjs-cell\" id=\"i1n5\"></div></div></body><style>* { box-sizing: border-box; } body {margin: 0;}.gjs-row{display:table;padding-top:10px;padding-right:10px;padding-bottom:10px;padding-left:10px;width:100%;}.gjs-cell{width:8%;display:table-cell;height:75px;}#i2ny{width:30%;}#i1n5{width:70%;}@media (max-width: 768px){.gjs-cell{width:100%;display:block;}}</style>', 1, '2023-12-08 10:14:13', '2023-12-08 10:14:13');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `pages`
--
ALTER TABLE `pages`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `pages`
--
ALTER TABLE `pages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;


-- Create user table

CREATE TABLE `users` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `first_name` varchar(255) NOT NULL,
   `last_name` varchar(255) NOT NULL,
    `email` varchar(255) NOT NULL,
    `password` varchar(255) NOT NULL,
    `role_id` int(11) NOT NULL,
    `role_type` varchar(255) NOT NULL,
    `status` varchar(255) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


  INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`,`role_id`, `role_type`,`status`,`created_at`, `updated_at`) VALUES
(1, 'Pavithra', 'Sethuraman', 'shankar.pavithra92@gmail.com','$2b$10$FVUwPGJgPyqMy5FofNQpQ.WiBK9/TT.wfEDNB7cYLpXICMiEBbsPq', 1,'AUTHOR','Inactive', '2023-12-21 14:38:54', '2023-12-21 14:38:54'),


CREATE TABLE `tokens` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `user_id` int(11) NOT NULL,
   `token` varchar(255) NOT NULL,
    `expiry` int(11) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

  CREATE TABLE `roles` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `role_name` varchar(255) NOT NULL,
   `status` varchar(255) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE `modules` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `module_name` varchar(255) NOT NULL,
   `status` varchar(255) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


      CREATE TABLE `permissions` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `role_id` int(11) NOT NULL,
    `module_id` int(11) NOT NULL,
    `write_permission` boolean NOT NULL,
    `read_permission` boolean NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  
        CREATE TABLE `uploads` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `file` JSON  NOT NULL,
    `filename` varchar(255) NOT NULL,
    `altname` varchar(255) NOT NULL,
    `author` varchar(255) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  
          CREATE TABLE `categories` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `category_name` varchar(255) NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  
    CREATE TABLE `events` (
    `id` int(11)  NOT NULL AUTO_INCREMENT,
    `event_name` varchar(255) NOT NULL,
    `featured_image` JSON  DEFAULT NULL,
    `description` text DEFAULT NULL,
    `start_date` DATE DEFAULT NULL,
    `end_date` DATE DEFAULT NULL,
    `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
    `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  
 CREATE TABLE `blogs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `date` date DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `image_ref` int(11) DEFAULT NULL,
  `image_title` varchar(255) DEFAULT NULL,
  `image_caption` varchar(255) DEFAULT NULL,
  `image_description` text DEFAULT NULL,
  `image_alt_text` text DEFAULT NULL,
  `image_featured` varchar(255) DEFAULT NULL,
  `categories` varchar(100) DEFAULT NULL,
  `tags` JSON DEFAULT NULL,
  `kw` varchar(155) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `status` enum('publish','draft','private') NOT NULL DEFAULT 'publish',
  `author_username` varchar(55) DEFAULT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `facebook` varchar(255) DEFAULT NULL,
  `twitter` varchar(255) DEFAULT NULL,
  `whatsapp` varchar(255) DEFAULT NULL,
  `created_time` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_time` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
   PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;