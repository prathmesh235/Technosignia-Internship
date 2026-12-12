
package com.wanderly.studentmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.wanderly.studentmanagement.entity.Inquiry;
import com.wanderly.studentmanagement.repository.InquiryRepository;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public InquiryService(InquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    public Inquiry saveInquiry(Inquiry inquiry) {
        return inquiryRepository.save(inquiry);
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll();
    }

    public Inquiry getInquiryById(Long id) {
        return inquiryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inquiry not found with ID: " + id));
    }

    public void deleteInquiry(Long id) {
        Inquiry inquiry = getInquiryById(id);
        inquiryRepository.delete(inquiry);
    }
}
