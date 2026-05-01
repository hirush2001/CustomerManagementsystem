package com.cms.service;

import com.cms.dto.AddressDTO;
import com.cms.dto.CustomerDTO;
import com.cms.entity.City;
import com.cms.entity.Customer;
import com.cms.entity.CustomerAddress;
import com.cms.repository.CityRepository;
import com.cms.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerService {
    private final CustomerRepository customerRepository;
    private final CityRepository cityRepository;

    @Transactional
    public CustomerDTO saveCustomer(CustomerDTO dto) {
        // Validate NIC uniqueness before attempting to save to avoid DB constraint errors
        if (dto.getNic() != null) {
            customerRepository.findByNic(dto.getNic()).ifPresent(existing -> {
                if (dto.getId() == null || !existing.getId().equals(dto.getId())) {
                    throw new com.cms.exception.NicAlreadyExistsException(dto.getNic());
                }
            });
        }
        Customer customer = new Customer();
        if (dto.getId() != null) {
            customer = customerRepository.findById(dto.getId()).orElse(new Customer());
        }
        customer.setName(dto.getName());
        customer.setDob(dto.getDob());
        customer.setNic(dto.getNic());
        customer.setMobileNumbers(dto.getMobileNumbers());
        
        customer.getAddresses().clear();
        if (dto.getAddresses() != null) {
            for (AddressDTO addrDto : dto.getAddresses()) {
                CustomerAddress address = new CustomerAddress();
                address.setAddressLine1(addrDto.getAddressLine1());
                address.setAddressLine2(addrDto.getAddressLine2());
                address.setCountry(addrDto.getCountry());
                address.setCity(addrDto.getCity());
                address.setCustomer(customer);
                customer.getAddresses().add(address);
            }
        }
        
        customer.getFamilyMembers().clear();
        if (dto.getFamilyMemberIds() != null) {
            final Customer finalCustomer = customer;
            for (Long fid : dto.getFamilyMemberIds()) {
                customerRepository.findById(fid).ifPresent(f -> finalCustomer.getFamilyMembers().add(f));
            }
        }
        
        customer = customerRepository.save(customer);
        dto.setId(customer.getId());
        return dto;
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<CustomerDTO> getAllCustomerDTOs() {
        return customerRepository.findAll().stream()
                .map(customer -> getCustomerDTO(customer.getId()))
                .collect(Collectors.toList());
    }

    public Customer getCustomer(Long id) {
        return customerRepository.findById(id).orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    public CustomerDTO getCustomerDTO(Long id) {
        Customer customer = getCustomer(id);
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setDob(customer.getDob());
        dto.setNic(customer.getNic());
        dto.setMobileNumbers(customer.getMobileNumbers());
        
        List<AddressDTO> addressDTOs = new ArrayList<>();
        for (CustomerAddress address : customer.getAddresses()) {
            AddressDTO addrDto = new AddressDTO();
            addrDto.setAddressLine1(address.getAddressLine1());
            addrDto.setAddressLine2(address.getAddressLine2());
            addrDto.setCity(address.getCity());
            addrDto.setCountry(address.getCountry());
            addressDTOs.add(addrDto);
        }
        dto.setAddresses(addressDTOs);
        
        List<Long> familyMemberIds = customer.getFamilyMembers().stream()
                .map(Customer::getId).collect(Collectors.toList());
        dto.setFamilyMemberIds(familyMemberIds);
        
        return dto;
    }

    @Transactional
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }
    
    @Async
    @Transactional
    public void processBulkExcel(MultipartFile file) {
        try (InputStream is = file.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
            Sheet sheet = workbook.getSheetAt(0);
            List<Customer> batch = new ArrayList<>();
            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;
                
                String name = row.getCell(0).getStringCellValue();
                LocalDate dob = row.getCell(1).getLocalDateTimeCellValue().toLocalDate();
                String nic = row.getCell(2).getStringCellValue();
                
                Customer c = new Customer();
                c.setName(name);
                c.setDob(dob);
                c.setNic(nic);
                batch.add(c);
                
                if (batch.size() >= 1000) {
                    customerRepository.saveAll(batch);
                    batch.clear();
                }
            }
            if (!batch.isEmpty()) {
                customerRepository.saveAll(batch);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}